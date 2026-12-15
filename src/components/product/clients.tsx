import { useLanguage } from "@/context/language-context"

const brands = [
  {
    id: "loom",
    content: (
      <div className="flex items-center gap-1.5">
        <svg className="h-5 w-5" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
          <circle cx="12" cy="12" r="3.5" />
          <path d="M12 2a10 10 0 0 0-3.16.51l1.54 2.67A7 7 0 0 1 12 5V2zm7.49 4.34A10 10 0 0 0 17 3.84l-1.5 2.6A7 7 0 0 1 18.23 9l2.76-.66zM22 12a10 10 0 0 0-.51-3.16l-2.67 1.54A7 7 0 0 1 19 12h3zm-2.34 7.49A10 10 0 0 0 20.16 17l-2.6-1.5A7 7 0 0 1 15 18.23l.66 2.76zM12 22a10 10 0 0 0 3.16-.51l-1.54-2.67A7 7 0 0 1 12 19v3zm-7.49-4.34A10 10 0 0 0 7 20.16l1.5-2.6A7 7 0 0 1 5.77 15l-2.76.66zM2 12a10 10 0 0 0 .51 3.16l2.67-1.54A7 7 0 0 1 5 12H2zm2.34-7.49A10 10 0 0 0 3.84 7l2.6 1.5A7 7 0 0 1 9 5.77L8.34 3.01z" opacity="0.8" />
        </svg>
        <span className="font-heading text-lg font-semibold tracking-tight">loom</span>
      </div>
    ),
  },
  {
    id: "imgur",
    content: <span className="font-heading text-xl font-semibold lowercase tracking-tight">imgur</span>,
  },
  {
    id: "apple-watch",
    content: (
      <div className="flex items-center gap-1.5">
        <svg className="h-5 w-5" viewBox="0 0 170 170" fill="currentColor" aria-hidden="true">
          <path d="M150.37 130.25c-2.45 5.66-5.35 10.87-8.71 15.66-4.58 6.53-8.33 11.05-11.22 13.56-4.48 4.12-9.28 6.23-14.42 6.35-3.69 0-8.14-1.05-13.32-3.18-5.19-2.12-9.97-3.17-14.34-3.17-4.58 0-9.49 1.05-14.75 3.17-5.26 2.13-9.5 3.24-12.74 3.35-4.35.13-9.16-1.9-14.42-6.08-3.69-3.04-7.67-7.81-11.96-14.34-5.74-8.8-10.36-18.73-13.85-29.79-3.48-11.05-5.22-21.75-5.22-32.08 0-14.34 3.69-26.31 11.05-35.91 7.37-9.6 16.5-14.49 27.39-14.67 4.8 0 10.23 1.25 16.3 3.75 6.07 2.5 10.15 3.82 12.24 3.96 1.85-.14 6.05-1.5 12.6-4.08 6.56-2.58 12.01-3.79 16.35-3.63 12.59.87 22.86 5.66 30.8 14.37-11.05 6.74-16.46 16.09-16.24 28.05.22 9.57 3.81 17.5 10.77 23.8 6.96 6.3 15.08 10 24.36 11.09-2.07 6.3-4.58 12.72-7.53 19.26zM119.22 31.84c0-7.39 2.67-14.46 8.01-21.21 5.34-6.75 11.97-10.63 19.89-11.63.11 1.2.16 2.18.16 2.94 0 7.39-2.83 14.68-8.49 21.87-5.66 7.18-12.39 11.09-20.19 11.73-.33-1.2-.49-2.43-.49-3.7z" />
        </svg>
        <span className="font-heading text-base font-semibold tracking-[0.18em]">WATCH</span>
      </div>
    ),
  },
  {
    id: "yahoo",
    content: <span className="font-heading text-xl font-semibold lowercase tracking-tight">yahoo!</span>,
  },
  {
    id: "tumblr",
    content: <span className="font-heading text-xl font-semibold lowercase tracking-tight">tumblr</span>,
  },
  {
    id: "brave",
    content: (
      <div className="flex items-center gap-2">
        <svg className="h-5 w-5" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
          <path d="M12 2L4 6v6c0 5.55 3.84 10.74 8 12 4.16-1.26 8-6.45 8-12V6l-8-4zm0 2.18l6 3V12c0 4.52-3.13 8.75-6 9.88-2.87-1.13-6-5.36-6-9.88V7.18l6-3zm-1 5.32l-2.5 2.5 1.41 1.41L11 12.33V17h2v-4.67l1.09 1.09 1.41-1.41-2.5-2.5-1 1-1-1z" />
        </svg>
        <span className="font-heading text-lg font-semibold tracking-tight">Brave</span>
      </div>
    ),
  },
]

export function Clients() {
  const { t, isRtl } = useLanguage()

  return (
    <section id="clients" className="section-muted py-20 md:py-24">
      <div className="page-shell">
        <div className="mx-auto max-w-3xl text-center">
          <span className="section-label">{t.clients.badge}</span>

          <h2 className="mt-3 font-heading text-[clamp(2rem,4.5vw,3rem)] font-semibold text-ink">
            {t.clients.title}
          </h2>

          <p className="mx-auto mt-4 max-w-2xl text-[17px] leading-relaxed text-ash sm:text-[19px]">
            {t.clients.subtitle}
          </p>
        </div>

        <div className="mt-12 grid grid-cols-2 items-center gap-x-6 gap-y-8 sm:grid-cols-3 lg:grid-cols-6">
          {brands.map((brand) => (
            <div
              key={brand.id}
              className="flex items-center justify-center text-ash opacity-80 transition-opacity duration-300 hover:text-ink hover:opacity-100"
            >
              {brand.content}
            </div>
          ))}
        </div>

        <p className="mt-10 text-center text-[13px] text-ash">
          {isRtl
            ? "شراكات مستمرة مع أكثر من 2,500 علامة تجارية عالمية ومحلية"
            : "Long-term partnerships with 2,500+ global & regional brands"}
        </p>
      </div>
    </section>
  )
}
