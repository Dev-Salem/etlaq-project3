/** Load the optional Studio runtime only after its authenticated installation. */
export function installEditBridgeLoader(win: Window, doc: Document): () => void {
  if (win.parent === win) return () => {}
  let parentOrigin: string
  try {
    const referrer = new URL(doc.referrer)
    if (!/^https?:$/.test(referrer.protocol)) return () => {}
    parentOrigin = referrer.origin
  } catch { return () => {} }

  const queued = new Map<string, unknown>()
  const replayable = new Set([
    "etlaq:visual-editor/init", "etlaq:visual-editor/mode",
    "etlaq:edit-text-init", "etlaq:edit-text-toggle",
  ])
  let script: HTMLScriptElement | null = null
  let timer: ReturnType<typeof setTimeout> | undefined
  let attempts = 0
  let loaded = Boolean((win as Window & { __etlaqEditMode?: unknown }).__etlaqEditMode)
  let disposed = false

  const fail = () => {
    clearTimeout(timer)
    if (script) { script.onload = null; script.onerror = null; script.remove() }
    script = null
    queued.clear()
    // No URLs, messages, session tokens or page content in diagnostics.
    console.warn("[etlaq edit-bridge] optional runtime load unavailable", { attempt: attempts })
  }
  const receive = (event: MessageEvent) => {
    if (disposed || loaded || event.source !== win.parent || event.origin !== parentOrigin) return
    const data = event.data as { type?: unknown; protocolVersion?: unknown } | null
    if (!data || typeof data !== "object" || typeof data.type !== "string") return
    if (data.type === "etlaq:edit-runtime-load" && data.protocolVersion === 1) {
      if (script || attempts >= 2) return
      attempts += 1
      script = doc.createElement("script")
      script.src = "/__etlaq/edit-mode.js"
      script.async = true
      script.onerror = fail
      script.onload = () => {
        clearTimeout(timer)
        if (disposed) return
        if (!(win as Window & { __etlaqEditMode?: unknown }).__etlaqEditMode) { fail(); return }
        loaded = true
        for (const value of queued.values()) {
          win.dispatchEvent(new MessageEvent("message", {
            data: value, source: win.parent, origin: parentOrigin,
          }))
        }
        queued.clear()
      }
      timer = setTimeout(fail, 15_000)
      doc.head.appendChild(script)
    } else if (script && replayable.has(data.type)) {
      try {
        if (JSON.stringify(data).length <= 8192) queued.set(data.type, data)
      } catch { /* Ignore malformed optional messages. */ }
    }
  }
  win.addEventListener("message", receive)
  return () => {
    disposed = true
    win.removeEventListener("message", receive)
    clearTimeout(timer)
    queued.clear()
    if (!loaded && script) { script.onload = null; script.onerror = null; script.remove() }
  }
}
