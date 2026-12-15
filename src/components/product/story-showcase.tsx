import { useState } from "react"
import { Check, Layers, SlidersHorizontal, BarChart, Cpu } from "lucide-react"
import { useLanguage } from "@/context/language-context"

export function StoryShowcase() {
  const { t } = useLanguage()
  const [activeTab, setActiveTab] = useState<"flow" | "insights" | "apps">("flow")

  const tabs = [
    { id: "flow" as const, label: t.storyShowcase.tabs.flow.label, icon: SlidersHorizontal },
    { id: "insights" as const, label: t.storyShowcase.tabs.insights.label, icon: BarChart },
    { id: "apps" as const, label: t.storyShowcase.tabs.apps.label, icon: Layers },
  ]

  const currentTabContent = t.storyShowcase.tabs[activeTab]

  return (
    <section id="showcase" className="overflow-hidden bg-[#1d1d1f] py-20 text-white md:py-28 dark:bg-[#0a0a0a]">
      <div className="page-shell">
        <div className="grid items-center gap-14 lg:grid-cols-2 lg:gap-16">
          {/* Product visual */}
          <div className="order-2 lg:order-1">
            <div className="relative rounded-[1.75rem] bg-[#f5f5f7] p-6 text-[#1d1d1f] shadow-[0_40px_90px_-45px_rgba(0,0,0,0.85)] sm:p-8">
                <div className="flex items-center justify-between gap-3">
                  <span className="text-xs font-medium text-[#6e6e73]">
                    {t.storyShowcase.visualCard.workflowTitle}
                  </span>
                  <span className="flex items-center gap-1.5 rounded-full bg-[#e8f6ec] px-2.5 py-1 text-[11px] font-medium text-[#1d7a3e]">
                    <span className="h-1.5 w-1.5 rounded-full bg-[#1d7a3e]" aria-hidden="true" />
                    {t.storyShowcase.visualCard.activeNow}
                  </span>
                </div>

                <div className="mt-6 flex items-center gap-3">
                  <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-[#1d1d1f] text-white">
                    <Cpu className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <div className="text-start">
                    <p className="font-heading text-base font-semibold">
                      {t.storyShowcase.visualCard.instantProcessing}
                    </p>
                    <p className="text-xs text-[#6e6e73]">{t.storyShowcase.visualCard.ratePerHour}</p>
                  </div>
                </div>

                <div className="mt-6 border-t border-black/10 pt-5">
                  <p className="text-xs text-[#6e6e73]">{t.storyShowcase.visualCard.conversionRate}</p>
                  <div className="mt-1 flex items-baseline gap-3">
                    <span className="font-heading text-4xl font-semibold tracking-tight">
                      {t.storyShowcase.visualCard.conversionValue}
                    </span>
                    <span className="text-xs font-medium text-[#1d7a3e]">
                      {t.storyShowcase.visualCard.comparedToLastMonth}
                    </span>
                  </div>
                  <div className="mt-4 h-1.5 w-full overflow-hidden rounded-full bg-black/10">
                    <div className="h-full w-[72%] rounded-full bg-[#0071e3]" />
                  </div>
                </div>
            </div>
          </div>

          {/* Editorial */}
          <div className="order-1 flex flex-col items-start text-start lg:order-2">
            <span className="text-[13px] font-semibold text-[#2997ff]">{t.storyShowcase.badge}</span>

            <h2 className="mt-3 font-heading text-[clamp(2rem,4.5vw,3rem)] font-semibold">
              {t.storyShowcase.title}
            </h2>

            <p className="mt-4 max-w-xl text-[17px] leading-relaxed text-white/60 sm:text-[19px]">
              {t.storyShowcase.subtitle}
            </p>

            {/* Segmented control */}
            <div className="mt-8 w-full max-w-md rounded-full bg-white/[0.08] p-1">
              <div className="grid grid-cols-3 gap-1">
                {tabs.map((item) => {
                  const Icon = item.icon
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => setActiveTab(item.id)}
                      aria-pressed={activeTab === item.id}
                      className={`flex cursor-pointer items-center justify-center gap-1.5 rounded-full px-2 py-2 text-[12px] font-medium transition-colors ${
                        activeTab === item.id
                          ? "bg-white text-[#1d1d1f]"
                          : "text-white/60 hover:text-white"
                      }`}
                    >
                      <Icon className="h-3.5 w-3.5" aria-hidden="true" />
                      <span className="truncate">{item.label}</span>
                    </button>
                  )
                })}
              </div>
            </div>

            <div className="mt-5 max-w-md rounded-2xl bg-white/[0.05] p-5 text-start">
              <p className="font-heading text-sm font-semibold text-white">{currentTabContent.title}</p>
              <p className="mt-1.5 text-[13px] leading-relaxed text-white/60">{currentTabContent.desc}</p>
            </div>

            <ul className="mt-7 flex flex-col gap-2.5 text-[13px] text-white/70">
              {t.storyShowcase.bullets.map((bullet, idx) => (
                <li key={idx} className="flex items-center gap-2.5">
                  <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-white/10 text-white">
                    <Check className="h-3 w-3 stroke-[2.5]" aria-hidden="true" />
                  </span>
                  <span>{bullet}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  )
}
