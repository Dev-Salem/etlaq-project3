import { readFile } from "node:fs/promises"
import type { Plugin, ViteDevServer } from "vite"

const endpoint = "/__etlaq_preview/"
const loopback = new Set(["127.0.0.1", "::1", "::ffff:127.0.0.1"])

function json(response: import("node:http").ServerResponse, status: number, value: unknown) {
  response.statusCode = status
  response.setHeader("content-type", "application/json; charset=utf-8")
  response.setHeader("cache-control", "no-store")
  response.end(JSON.stringify(value))
}

async function body(request: import("node:http").IncomingMessage) {
  let value = ""
  for await (const chunk of request) {
    value += String(chunk)
    if (value.length > 64_000) throw new Error("preview_gate_payload_limit")
  }
  return value ? (JSON.parse(value) as Record<string, unknown>) : {}
}

function safePaths(value: unknown): string[] {
  if (!Array.isArray(value) || value.length > 32) throw new Error("preview_gate_paths")
  return [...new Set(value)].map((path) => {
    if (
      typeof path !== "string" ||
      !path ||
      path.length > 256 ||
      path.startsWith("/") ||
      path.includes("\\") ||
      path.split("/").some((part) => !part || part === "." || part === "..")
    )
      throw new Error("preview_gate_paths")
    return path
  })
}

async function probe(server: ViteDevServer, paths: string[], revision: number) {
  server.moduleGraph.invalidateAll()
  for (const path of paths) {
    if (path === "index.html") {
      await server.transformIndexHtml("/", await readFile(path, "utf8"))
      continue
    }
    if (!/\.(?:css|[cm]?[jt]sx?)$/.test(path)) continue
    const result = await server.transformRequest(`/${path}?etlaq_revision=${revision}`)
    if (!result) throw new Error(`Unable to compile ${path}`)
  }
}

/** Host-only revision gate. File watching continues, but clients receive no
 * update until every changed module passes Vite's transform/import analysis. */
export function etlaqPreviewGate(): Plugin {
  let buffered = false
  let candidateRevision: number | undefined
  let publishedRevision = 0
  const observed = new Set<string>()
  return {
    name: "etlaq-preview-gate",
    enforce: "post",
    handleHotUpdate(context) {
      if (!buffered) return
      observed.add(context.file)
      return []
    },
    configureServer(server) {
      server.middlewares.use(async (request, response, next) => {
        const url = new URL(request.url ?? "/", "http://localhost")
        if (!url.pathname.startsWith(endpoint)) return next()
        if (!loopback.has(request.socket.remoteAddress ?? ""))
          return json(response, 403, { ok: false, error: "preview_gate_local_only" })
        try {
          const input = await body(request)
          if (url.pathname === `${endpoint}begin` && request.method === "POST") {
            const revision = Number(input.revision)
            if (!Number.isSafeInteger(revision) || revision < 0)
              throw new Error("preview_gate_revision")
            if (buffered && candidateRevision !== revision)
              return json(response, 409, { ok: false, error: "preview_gate_busy" })
            buffered = true
            candidateRevision = revision
            observed.clear()
            return json(response, 200, { ok: true, publishedRevision })
          }
          if (url.pathname === `${endpoint}cancel` && request.method === "POST") {
            buffered = false
            candidateRevision = undefined
            observed.clear()
            return json(response, 200, { ok: true, publishedRevision })
          }
          if (url.pathname === `${endpoint}publish` && request.method === "POST") {
            const revision = Number(input.revision)
            if (!buffered || candidateRevision !== revision)
              return json(response, 409, { ok: false, error: "preview_gate_revision" })
            const paths = safePaths(input.paths)
            try {
              await probe(server, paths, revision)
            } catch (error) {
              const message = error instanceof Error ? error.message : "Compilation failed"
              return json(response, 409, {
                ok: false,
                error: "preview_compile_failed",
                diagnostic: message.slice(0, 2_000),
                publishedRevision,
              })
            }
            publishedRevision = revision
            buffered = false
            candidateRevision = undefined
            observed.clear()
            server.ws.send({ type: "full-reload", path: "*" })
            return json(response, 200, { ok: true, publishedRevision })
          }
          if (url.pathname === `${endpoint}status` && request.method === "GET")
            return json(response, 200, {
              ok: true,
              buffered,
              candidateRevision,
              publishedRevision,
              observed: observed.size,
            })
          return json(response, 404, { ok: false, error: "preview_gate_operation" })
        } catch (error) {
          return json(response, 400, {
            ok: false,
            error: error instanceof Error ? error.message.slice(0, 200) : "preview_gate_invalid",
          })
        }
      })
    },
  }
}
