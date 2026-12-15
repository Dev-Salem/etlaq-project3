const MAX_MESSAGE_LENGTH = 8_000
const MAX_STACK_LENGTH = 12_000
const DEDUPE_WINDOW_MS = 5_000
const CAUSE_DEPTH_LIMIT = 5
const recentErrors = new Map<string, number>()

type BrowserErrorKind =
  "console_error" | "runtime_error" | "unhandled_rejection"

export type EtlaqErrorOptions = {
  mechanism?:
    "manual" | "onerror" | "unhandledrejection" | "react_error_boundary"
  handled?: boolean
  severity?: "error" | "warning" | "info"
}

function redact(value: string) {
  return value
    .replace(
      /(authorization|cookie|token|password|secret|api[-_]?key)\s*[:=]\s*[^\s,;]+/gi,
      "$1=[redacted]"
    )
    .replace(/(?:https?:\/\/)[^\s/@]+:[^\s/@]+@/gi, "https://[redacted]@")
}

function safeStringify(value: unknown): string {
  try {
    return JSON.stringify(value) ?? String(value)
  } catch {
    return String(value)
  }
}

export function describeEtlaqError(error: unknown): string {
  if (error instanceof Response)
    return `Response ${error.status}${error.url ? ` at ${error.url}` : ""}`
  const parts: string[] = []
  let current: unknown = error
  for (let depth = 0; depth < CAUSE_DEPTH_LIMIT && current != null; depth++) {
    if (!(current instanceof Error)) {
      parts.push(typeof current === "string" ? current : safeStringify(current))
      break
    }
    const status = current as Error & { status?: unknown; statusCode?: unknown }
    const statusValue = status.status ?? status.statusCode
    parts.push(
      `${depth === 0 ? "" : "caused by: "}${current.stack ?? `${current.name}: ${current.message}`}${typeof statusValue === "number" ? ` (status ${statusValue})` : ""}`
    )
    current = current.cause
  }
  return redact(parts.join("\n")).slice(0, MAX_STACK_LENGTH)
}

function serializeValue(value: unknown): string {
  if (value instanceof Error || value instanceof Response)
    return describeEtlaqError(value)

  if (typeof value === "string") {
    return value
  }

  try {
    return safeStringify(value)
  } catch {
    return String(value)
  }
}

function reportBrowserError(
  kind: BrowserErrorKind,
  message: string,
  stack?: string,
  options: EtlaqErrorOptions = {},
  context: Record<string, string> = {}
) {
  const normalizedMessage = redact(message.trim()).slice(0, MAX_MESSAGE_LENGTH)
  if (!normalizedMessage || window.parent === window) {
    return
  }

  const fingerprint = `${kind}:${normalizedMessage}`
  const now = Date.now()
  const previous = recentErrors.get(fingerprint)
  if (previous && now - previous < DEDUPE_WINDOW_MS) {
    return
  }
  recentErrors.set(fingerprint, now)

  window.parent.postMessage(
    {
      type: "etlaq.preview.browser_error",
      version: 1,
      entry: {
        timestamp: new Date(now).toISOString(),
        level: "error",
        source: `browser:${kind}`,
        message: normalizedMessage,
        data: {
          kind,
          route: window.location.pathname,
          mechanism: options.mechanism ?? "manual",
          handled: options.handled ?? false,
          severity: options.severity ?? "error",
          stack: stack ? redact(stack).slice(0, MAX_STACK_LENGTH) : undefined,
          ...context,
        },
      },
    },
    "*"
  )
}

export function reportEtlaqError(
  error: unknown,
  context: Record<string, string> = {},
  options: EtlaqErrorOptions = {}
) {
  if (typeof window === "undefined") return
  const description = describeEtlaqError(error)
  reportBrowserError(
    "runtime_error",
    description || "Caught application error",
    error instanceof Error ? description : undefined,
    options,
    Object.fromEntries(
      Object.entries(context)
        .slice(0, 12)
        .map(([key, value]) => [
          key.slice(0, 64),
          redact(String(value)).slice(0, 500),
        ])
    )
  )
}

if (typeof window !== "undefined") {
  window.addEventListener("error", (event) => {
    reportBrowserError(
      "runtime_error",
      event.message || "Unhandled browser error",
      event.error instanceof Error ? event.error.stack : undefined,
      { mechanism: "onerror", handled: false, severity: "error" }
    )
  })

  window.addEventListener("unhandledrejection", (event) => {
    const reason = serializeValue(event.reason)
    reportBrowserError(
      "unhandled_rejection",
      reason || "Unhandled promise rejection",
      event.reason instanceof Error ? event.reason.stack : undefined,
      { mechanism: "unhandledrejection", handled: false, severity: "error" }
    )
  })

  const originalConsoleError = console.error.bind(console)
  console.error = (...args: unknown[]) => {
    originalConsoleError(...args)
    const message = args.map(serializeValue).filter(Boolean).join(" ")
    reportBrowserError(
      "console_error",
      message || "Browser console error",
      args.find((value): value is Error => value instanceof Error)?.stack
    )
  }
}
