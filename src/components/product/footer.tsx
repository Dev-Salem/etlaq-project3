import { ArrowUp } from "lucide-react"
import { useLanguage } from "@/context/language-context"

export function Footer() {
  const { t } = useLanguage()
  const currentYear = new Date().getFullYear()

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" })
  }

  const columns = [
    { title: t.footer.productCol, links: t.footer.productLinks },
    { title: t.footer.solutionsCol, links: t.footer.solutionLinks },
    { title: t.footer.legalCol, links: t.footer.legalLinks },
  ]

  return (
    <footer id="footer" className="section-muted border-t border-hairline pt-14 pb-10">      <div className="page-shell">
        <div className="grid grid-cols-1 gap-10 pb-12 md:grid-cols-2 lg:grid-cols-5">
          {/* Brand */}
          <div className="flex flex-col items-start text-start lg:col-span-2">
            <a href="#top" className="text-ink transition-opacity hover:opacity-60">
              <span className="font-heading text-[17px] font-semibold tracking-[-0.02em]">
                {t.nav.brandName}
              </span>
            </a>

            <p className="mt-4 max-w-xs text-[12px] leading-relaxed text-ash">{t.footer.tagline}</p>

            <div className="mt-5 flex items-center gap-4 text-[12px] text-ash">
              {[
                { href: "https://x.com", label: "X account", text: "X" },
                { href: "https://linkedin.com", label: "LinkedIn page", text: "in" },
                { href: "https://youtube.com", label: "YouTube channel", text: "YT" },
              ].map((social) => (
                <a
                  key={social.text}
                  href={social.href}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={social.label}
                  className="transition-opacity hover:opacity-60"
                >
                  {social.text}
                </a>
              ))}
            </div>
          </div>

          {columns.map((col) => (
            <div key={col.title}>
              <div className="text-[12px] font-semibold text-ink">{col.title}</div>
              <ul className="mt-3.5 flex flex-col gap-2.5 text-[12px] text-ash">
                {col.links.map((item, idx) => (
                  <li key={idx}>
                    <a href={item.href} className="transition-colors hover:text-ink hover:underline">
                      {item.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="flex flex-col items-center justify-between gap-3 border-t border-hairline pt-6 text-[11.5px] text-ash sm:flex-row">
          <div>{t.footer.copyright(currentYear)}</div>

          <button
            type="button"
            onClick={scrollToTop}
            className="flex cursor-pointer items-center gap-1.5 transition-colors hover:text-ink"
          >
            <span>{t.footer.backToTop}</span>
            <ArrowUp className="h-3.5 w-3.5" aria-hidden="true" />
          </button>
        </div>
      </div>
    </footer>
  )
}
