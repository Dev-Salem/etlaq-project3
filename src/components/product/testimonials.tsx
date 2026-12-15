import { Star } from "lucide-react"
import { useLanguage } from "@/context/language-context"

export function Testimonials() {
  const { t } = useLanguage()

  return (
    <section id="testimonials" className="section-muted py-20 md:py-28">
      <div className="page-shell">
        <div className="mx-auto max-w-2xl text-center">
          <span className="section-label">{t.testimonials.badge}</span>

          <h2 className="mt-3 font-heading text-[clamp(2rem,4.5vw,3rem)] font-semibold text-ink">
            {t.testimonials.title}
          </h2>

          <p className="mt-4 text-[17px] leading-relaxed text-ash sm:text-[19px]">
            {t.testimonials.subtitle}
          </p>
        </div>

        {/* Quiet stats */}
        <div className="mx-auto mt-12 grid max-w-3xl grid-cols-1 gap-8 border-y border-hairline py-8 sm:grid-cols-3">
          {t.testimonials.stats.map((stat, i) => (
            <div key={i} className="text-center">
              <div className="font-heading text-3xl font-semibold tracking-tight text-ink sm:text-4xl">
                {stat.value}
              </div>
              <div className="mt-1.5 text-[13px] text-ash">{stat.label}</div>
            </div>
          ))}
        </div>

        {/* Quotes */}
        <div className="mt-12 grid grid-cols-1 gap-4 md:grid-cols-3">
          {t.testimonials.items.map((item) => (
            <figure
              key={item.id}
              className="flex flex-col justify-between rounded-[1.75rem] bg-card p-8 text-start"
            >
              <div>
                <div className="flex items-center justify-between gap-3">
                  <div className="flex items-center gap-0.5 text-ink/30">
                    {[...Array(item.rating)].map((_, i) => (
                      <Star key={i} className="h-3 w-3 fill-current" aria-hidden="true" />
                    ))}
                    <span className="sr-only">{item.rating}/5</span>
                  </div>
                  <span className="text-[11px] font-medium text-ash">{item.stats}</span>
                </div>

                <blockquote className="mt-5 text-[17px] leading-relaxed text-ink">
                  “{item.quote}”
                </blockquote>
              </div>

              <figcaption className="mt-8 flex items-center gap-3 border-t border-hairline pt-5">
                <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-surface-muted text-[12px] font-semibold text-ink">
                  {item.avatarInitials}
                </div>
                <div>
                  <div className="text-[13px] font-semibold text-ink">{item.author}</div>
                  <div className="text-[12px] text-ash">
                    {item.role} · {item.company}
                  </div>
                </div>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  )
}
