import { useState } from "react"
import { Plus } from "lucide-react"
import { useLanguage } from "@/context/language-context"

export function Faq() {
  const { t } = useLanguage()
  const [openIdx, setOpenIdx] = useState<number | null>(0)

  const toggleFaq = (idx: number) => {
    setOpenIdx(openIdx === idx ? null : idx)
  }

  return (
    <section id="faq" className="section-canvas py-20 md:py-28">
      <div className="mx-auto max-w-3xl px-[clamp(1.25rem,5vw,3.5rem)]">
        <div className="text-center">
          <span className="section-label">{t.faq.badge}</span>

          <h2 className="mt-3 font-heading text-[clamp(2rem,4.5vw,3rem)] font-semibold text-ink">
            {t.faq.title}
          </h2>

          <p className="mt-4 text-[17px] leading-relaxed text-ash sm:text-[19px]">
            {t.faq.subtitle}
          </p>
        </div>

        <div className="mt-12 border-t border-hairline">
          {t.faq.items.map((faq, idx) => {
            const isOpen = openIdx === idx
            return (
              <div key={idx} className="border-b border-hairline">
                <button
                  type="button"
                  onClick={() => toggleFaq(idx)}
                  className="flex w-full cursor-pointer items-center justify-between gap-6 py-6 text-start transition-opacity hover:opacity-60"
                  aria-expanded={isOpen}
                >
                  <span className="font-heading text-[16px] font-medium text-ink sm:text-[17px]">
                    {faq.q}
                  </span>
                  <Plus
                    className={`h-4 w-4 shrink-0 text-ash transition-transform duration-300 ${
                      isOpen ? "rotate-45 text-ink" : ""
                    }`}
                    aria-hidden="true"
                  />
                </button>

                {isOpen && (
                  <div className="animate-in fade-in slide-in-from-top-1 pb-6 pe-10 text-start text-[15px] leading-relaxed text-ash duration-200">
                    {faq.a}
                  </div>
                )}
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
