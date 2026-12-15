import { useState } from "react"
import { Check } from "lucide-react"
import { useLanguage } from "@/context/language-context"

interface PricingProps {
  onSelectPlan: (planName: string) => void
}

export function Pricing({ onSelectPlan }: PricingProps) {
  const { t } = useLanguage()
  const [billingCycle, setBillingCycle] = useState<"monthly" | "annual">("annual")

  return (
    <section id="pricing" className="section-canvas py-20 md:py-28">
      <div className="page-shell">
        <div className="mx-auto max-w-2xl text-center">
          <span className="section-label">{t.pricing.badge}</span>

          <h2 className="mt-3 font-heading text-[clamp(2rem,4.5vw,3rem)] font-semibold text-ink">
            {t.pricing.title}
          </h2>

          <p className="mt-4 text-[17px] leading-relaxed text-ash sm:text-[19px]">
            {t.pricing.subtitle}
          </p>

          {/* Billing cycle */}
          <div className="mt-8 inline-flex items-center gap-1 rounded-full bg-surface-muted p-1">
            <button
              type="button"
              onClick={() => setBillingCycle("monthly")}
              aria-pressed={billingCycle === "monthly"}
              className={`cursor-pointer rounded-full px-4 py-1.5 text-[13px] font-medium transition-colors ${
                billingCycle === "monthly"
                  ? "bg-card text-ink shadow-sm"
                  : "text-ash hover:text-ink"
              }`}
            >
              {t.pricing.monthly}
            </button>
            <button
              type="button"
              onClick={() => setBillingCycle("annual")}
              aria-pressed={billingCycle === "annual"}
              className={`flex cursor-pointer items-center gap-2 rounded-full px-4 py-1.5 text-[13px] font-medium transition-colors ${
                billingCycle === "annual"
                  ? "bg-card text-ink shadow-sm"
                  : "text-ash hover:text-ink"
              }`}
            >
              <span>{t.pricing.annual}</span>
              <span className="rounded-full bg-accent-blue/10 px-1.5 py-0.5 text-[10px] font-semibold text-accent-blue">
                {t.pricing.saveBadge}
              </span>
            </button>
          </div>
        </div>

        <div className="mt-14 grid grid-cols-1 items-stretch gap-3 sm:gap-4 lg:grid-cols-3">
          {t.pricing.plans.map((plan) => {
            const price = billingCycle === "annual" ? plan.annualPrice : plan.monthlyPrice
            return (
              <div
                key={plan.id}
                className={`relative flex flex-col justify-between rounded-[1.75rem] p-8 text-start ${
                  plan.popular
                    ? "bg-card ring-1 ring-ink/10"
                    : "bg-surface-muted"
                }`}
              >
                <div>
                  <div className="flex items-baseline justify-between gap-3">
                    <h3 className="font-heading text-[21px] font-semibold text-ink">{plan.name}</h3>
                    <span
                      className={`text-[11px] font-medium ${plan.popular ? "text-accent-blue" : "text-ash"}`}
                    >
                      {plan.popular ? t.pricing.popularBadge : plan.badge}
                    </span>
                  </div>

                  <p className="mt-2.5 min-h-[34px] text-[13px] leading-relaxed text-ash">
                    {plan.description}
                  </p>

                  <div className="mt-6 flex flex-wrap items-baseline gap-x-1.5">
                    <span className="font-heading text-[40px] font-semibold leading-none tracking-[-0.03em] text-ink">
                      {price}
                    </span>
                    <span className="text-[14px] text-ash">{t.pricing.currency}</span>
                    <span className="w-full text-[12px] text-ash">
                      {t.pricing.perMonth} {billingCycle === "annual" && t.pricing.billedAnnually}
                    </span>
                  </div>

                  <div className="mt-7 border-t border-hairline pt-6">
                    <div className="text-[11px] font-medium text-ash">{t.pricing.includedHeader}</div>
                    <ul className="mt-4 flex flex-col gap-2.5">
                      {plan.features.map((feat, i) => (
                        <li key={i} className="flex items-start gap-2.5 text-[13px] text-ink">
                          <span className="mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-accent-blue/10 text-accent-blue">
                            <Check className="h-2.5 w-2.5 stroke-[3]" aria-hidden="true" />
                          </span>
                          <span className="leading-normal">{feat}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div className="mt-8">
                  <button
                    type="button"
                    onClick={() => onSelectPlan(plan.name)}
                    className={`w-full cursor-pointer rounded-full px-4 py-3 text-[14px] font-medium transition-colors ${
                      plan.popular
                        ? "btn-cta"
                        : "btn-secondary-custom"
                    }`}
                  >
                    {plan.ctaText}
                  </button>
                </div>
              </div>
            )
          })}
        </div>

        <p className="mt-8 text-center text-[12px] text-ash">{t.pricing.refundNote}</p>
      </div>
    </section>
  )
}
