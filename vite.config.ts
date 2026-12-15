import tailwindcss from "@tailwindcss/vite"
import { tanstackRouter } from "@tanstack/router-plugin/vite"
import viteReact from "@vitejs/plugin-react"
import { defineConfig } from "vite"
import { etlaqPreviewGate } from "./scripts/etlaq-preview-gate.ts"

export default defineConfig(({ mode }) => ({
  server: {
    host: "0.0.0.0",
    port: 3000,
    strictPort: true,
    allowedHosts: [".sandbox.etlaq.sa", ".preview.etlaq.sa"],
  },
  preview: {
    host: "0.0.0.0",
    port: 3000,
    strictPort: true,
    allowedHosts: [".sandbox.etlaq.sa", ".preview.etlaq.sa"],
  },
  resolve: {
    tsconfigPaths: true,
  },
  plugins: [
    etlaqPreviewGate(),
    tanstackRouter({
      target: "react",
      autoCodeSplitting: true,
      generatedRouteTree: "./src/routeTree.gen.ts",
    }),
    tailwindcss(),
    viteReact({
      babel:
        mode === "development"
          ? { plugins: ["./scripts/etlaq-source-metadata.cjs"] }
          : undefined,
    }),
  ],
}))
