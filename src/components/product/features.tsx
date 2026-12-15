import { useState } from "react"
import { Bot, BarChart3, Layers, ShieldCheck, Users, Headphones, ArrowRight } from "lucide-react"
import { useLanguage } from "@/context/language-context"

interface FeaturesProps {
  onSelectFeature?: (title: string) => void
}

const iconMap = {
  automation: Bot,
  analytics: BarChart3,
  integration: Layers,
  security: ShieldCheck,
  collaboration: Users,
  support: Headphones,
}

export function Features({ onSelectFeature }: FeaturesProps) {
  const { t, isRtl } = useLanguage()
  const [activeCategory, setActiveCategory] = useState<"all" | "automation" | "insights" | "security">("all")

  const filteredFeatures =
    activeCategory === "all" ? t.features.items : t.features.items.filter((f) => f.category === activeCategory)

  const tabs = [
    { id: "all" as const, label: t.features.tabs.all },
    { id: "automation" as const, label: t.features.tabs.automation },
    { id: "insights" as const, label: t.features.tabs.insights },
    { id: "security" as const, label: t.features.tabs.security },
  ]

  return (
    <section id="features" className="section-canvas py-20 md:py-28">
      <div className="page-shell">
        <div className="mx-auto max-w-2xl text-center">
          <span className="section-label">{t.features.badge}</span>

          <h2 className="mt-3 font-heading text-[clamp(2rem,4.5vw,3rem)] font-semibold text-ink">
            {t.features.title}
          </h2>

          <p className="mt-4 text-[17px] leading-relaxed text-ash sm:text-[19px]">
            {t.features.subtitle}
          </p>

          {/* Segmented filter */}
          <div className="mt-8 inline-flex flex-wrap items-center justify-center gap-1 rounded-full bg-surface-muted p-1">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveCategory(tab.id)}
                aria-pressed={activeCategory === tab.id}
                className={`cursor-pointer rounded-full px-4 py-1.5 text-[13px] font-medium transition-colors ${
                  activeCategory === tab.id
                    ? "bg-card text-ink shadow-sm"
                    : "text-ash hover:text-ink"
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        {/* Feature tiles */}
        <div className="mt-14 grid grid-cols-1 gap-3 sm:grid-cols-2 sm:gap-4 lg:grid-cols-3">
          {filteredFeatures.map((feat) => {
            const Icon = iconMap[feat.id as keyof typeof iconMap] || Bot

            return (
              <div
                key={feat.id}
                className="group flex flex-col justify-between rounded-[1.75rem] bg-surface-muted p-8 text-start transition-shadow duration-300 hover:shadow-[var(--elevation-raised)]"
              >
                <div>
                  <div className="flex items-start justify-between gap-3">
                    <Icon className="h-6 w-6 text-ink" strokeWidth={1.5} aria-hidden="true" />
                    <span className="text-[11px] font-medium uppercase tracking-[0.12em] text-ash">
                      {feat.badge}
                    </span>
                  </div>

                  <h3 className="mt-8 font-heading text-[21px] font-semibold text-ink">
                    {feat.title}
                  </h3>
                  <p className="mt-2 text-[14px] leading-relaxed text-ash">
                    {feat.description}
                  </p>
                </div>

                <div className="mt-8 flex flex-wrap items-center justify-between gap-3">
                  <span className="text-[12px] text-ash">{feat.metric}</span>
                  <button
                    type="button"
                    onClick={() => onSelectFeature?.(feat.title)}
                    className="link-cta cursor-pointer text-[13px] group/btn"
                  >
                    <span>{t.features.explore}</span>
                    <ArrowRight
                      className={`h-3.5 w-3.5 transition-transform ${isRtl ? "rotate-180 group-hover/btn:-translate-x-0.5" : "group-hover/btn:translate-x-0.5"}`}
                    />
                  </button>
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
