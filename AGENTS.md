# Etlaq Vite frontend workspace

This is a React SPA using React 19, TypeScript, Vite, Tailwind CSS 4, TanStack Router, shadcn/ui, Bun, and Node 24.

## Workspace map

- `src/routes/`: TanStack file-route modules. Add a `createFileRoute` module; the router plugin updates the generated route tree.
- `src/routeTree.gen.ts`: generated and runtime-owned. Never edit it by hand.
- `src/routes/__root.tsx`: shared providers and the protected Etlaq bridge mount.
- `src/components/ui/`: installed functional UI primitives.
- `src/styles.css`: product-owned identity, semantic tokens, Tailwind entry, layout, viewport, and accessibility styles.
- `etlaq-template.json`: generated capabilities, exports, ownership, and design contract.

## Commands

- `bun run dev`: development server on port 3000.
- `bun run typecheck`: TypeScript validation.
- `bun run lint`: Oxlint and ESLint.
- `bun run build`: production build into `dist/`.
- `bun run start`: serve the production build on port 3000.

## Integration boundaries

- Preserve the files classified as `runtimeOwned` in `etlaq-template.json`.
- Replace product identity and adapt product styling through `src/styles.css`. Remove the `--etlaq-starter-identity` marker after replacing every neutral starter value; an application retaining that marker is incomplete.
- Keep semantic token names and functional component behavior stable. Preserve the shared `--control-height`, `--control-height-lg`, `--elevation-raised`, and `--elevation-overlay` foundations; their values may be tuned for the product identity. Register semantic and product-specific tokens through `@theme inline`, and use every important product token in rendered components.
- Use standard Tailwind utilities or bracket syntax for intentional custom values. Use the shared `Button` for ordinary actions and `Button asChild` for navigation links; reserve raw buttons for specialized accessible controls.
- Follow the product-specific direction supplied by the Etlaq designer and record the implemented decisions in `etlaq.md`; do not start a second design-selection process inside the template.
- Customize shared component variants when the identity requires it and create defining product components under `src/components/product/`.
- Keep route-specific screen composition in `src/routes/`. Extract reusable or substantial sections into `src/components/product/`; do not create `src/pages/`.
- Update `index.html`, fonts, favicon, language, and direction so the document identity matches the product.
- Choose typography for the product and requested languages. The Arabic Fontsource catalog below is already installed; import only the selected family and required weights in `src/styles.css`, map it to the declared font roles, and use those roles in rendered routes or components. Do not load fonts from remote Google Fonts URLs. Explicit user font preferences take priority.
  - **IBM Plex Sans Arabic** (`@fontsource/ibm-plex-sans-arabic`): structured, neutral, and highly legible; suitable for enterprise products, dashboards, technical tools, and bilingual interfaces.
  - **Rubik** (`@fontsource-variable/rubik`): rounded and approachable; suitable for consumer products, commerce, education, and friendly application UI.
  - **Noto Naskh Arabic** (`@fontsource-variable/noto-naskh-arabic`): traditional, clear, and reading-focused; suitable for formal, multilingual, institutional, editorial, and content-heavy products.
  - **Estedad** (`@fontsource-variable/estedad`): contemporary with a strong Persian-Arabic character; suitable for polished SaaS, cultural products, and expressive interfaces.
  - **Baloo Bhaijaan 2** (`@fontsource-variable/baloo-bhaijaan-2`): playful, soft, and prominent; suitable for children, games, education, campaigns, and friendly display text. Avoid it for dense body copy.
  - **Mirza** (`@fontsource/mirza`): calligraphic and literary; suitable for cultural, editorial, heritage, and expressive display use. Use it only where its available weights remain readable.
  - **Alan Sans** (`@fontsource-variable/alan-sans`): clean and contemporary; suitable for modern products that need restrained Latin and Arabic-supporting UI typography.
  - **Parastoo** (`@fontsource-variable/parastoo`): warm, human, and readable; suitable for storytelling, education, publishing, and cultural interfaces.
  - **Zain** (`@fontsource/zain`): distinctive and editorial; suitable for Arabic-first brands, headlines, cultural products, and elegant content surfaces.
  - **Alyamama** (`@fontsource-variable/alyamama`): refined and text-oriented; suitable for Arabic reading, publishing, institutional content, and calm premium experiences.
  Use exactly one family for display, heading, body and utility roles, creating hierarchy through its weights, widths and sizes. Do not use a second family. Import only the weights actually rendered, and do not repeatedly default to the same family across unrelated products.
- Preserve `src/components/etlaq-edit-bridge.tsx`, its root mount, the bridge loader, and the source-metadata Vite plugin.
- Studio injects `/__etlaq/edit-mode.js`; do not commit that file or generated build output.
- Current supplied source and hashes are authoritative. Read only missing, ambiguous, or stale files.
- The base template has no bundled API server, database, authentication server, or stored credentials. A provisioned managed integration may supply these capabilities; use only its installed client, contracts, and environment bindings. Never expose secrets in browser code or `VITE_*` variables.
- Never create demo accounts, seeded sessions, visible demo-mode banners, or credentials that let visitors bypass authentication.
- Set document language and direction in `index.html` for the requested locale. Use logical CSS properties for bidirectional layouts.

Product planning, visual direction, implementation sequencing, skill selection, and verification policy are owned by the Etlaq agent runtime.

## Project guidance

- Read root `etlaq.md` at the start of work and after context compaction. Inspect current source before editing; the guide is a navigation aid, not a substitute for code.
- Update `etlaq.md` when durable architecture, routes, design decisions, user preferences, business/security constraints, or unresolved work changes. Maintain one accurate current project picture, not a task diary. Replace outdated facts in place, deduplicate repeated guidance, and remove obsolete or conflicting generated instructions. Latest explicit user decisions take priority; verify implementation facts against current source rather than historical completion claims. Preserve essential unique requirements and unresolved questions, distinguishing intended behavior from implemented and verified behavior.
- When `etlaq.md` exceeds 30 KiB (UTF-8 bytes), consolidate it during the normal update, aiming for 10-15 KiB as a soft target. Preserve essential unique user, security and business constraints even if the result must be longer; never hard-truncate. Do not accumulate task/phase history, full prompts, logs or PASS tables; retain only current actionable verification gaps and concise evidence where still relevant.
- Preserve explicit user constraints and unresolved corrections. Do not invent facts, copy transcripts, or store secrets or customer data.
- Keep one app guide: do not create duplicate DESIGN.md, MEMORY.md, docs/PROJECT.md, or project-memory.json files. Missing guidance must not block implementation.
- Keep template revision metadata runtime-owned; never change it merely because app knowledge changed.
