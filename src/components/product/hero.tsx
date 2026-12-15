import { useState } from "react"
import { Play, ArrowLeft, ArrowRight } from "lucide-react"
import { useLanguage } from "@/context/language-context"

interface HeroProps {
  onOpenVideo: () => void
  onOpenTrial: () => void
}

export function Hero({ onOpenVideo, onOpenTrial }: HeroProps) {
  const { t, isRtl } = useLanguage()
  const ForwardArrow = isRtl ? ArrowLeft : ArrowRight
  const [activeTab, setActiveTab] = useState<"overview" | "tasks">("overview")

  const trust = [t.hero.trustNoCard, t.hero.trustTrial, t.hero.trustSetup]

  return (
    <section id="top" className="relative overflow-hidden bg-surface pt-16 pb-20 md:pt-28 md:pb-28">
      <div className="page-shell">
        {/* Centered editorial headline */}
        <div className="mx-auto max-w-3xl text-center">
          <p className="section-label">{t.hero.releaseBadge}</p>

          <h1 className="mt-3 font-heading text-[clamp(2.6rem,7vw,5rem)] font-semibold text-ink">
            {t.hero.titlePart1}{" "}
            <span className="text-accent-blue">{t.hero.titleHighlight}</span>{" "}
            {t.hero.titlePart2}
          </h1>

          <p className="mx-auto mt-6 max-w-xl text-[19px] leading-snug text-ash sm:text-[21px]">
            {t.hero.subtitle}
          </p>

          <div className="mt-9 flex flex-wrap items-center justify-center gap-x-8 gap-y-4">
            <button
              onClick={onOpenTrial}
              type="button"
              className="btn-cta group cursor-pointer px-6 py-3 text-[15px]"
            >
              <span>{t.hero.startTrial}</span>
              <ForwardArrow
                className={`h-4 w-4 transition-transform ${isRtl ? "group-hover:-translate-x-1" : "group-hover:translate-x-1"}`}
              />
            </button>

            <button type="button" onClick={onOpenVideo} className="link-cta cursor-pointer text-[15px]">
              <Play className="h-3.5 w-3.5 fill-current" aria-hidden="true" />
              <span>{t.hero.watchDemo}</span>
            </button>
          </div>

          <ul className="mt-8 flex flex-wrap items-center justify-center gap-x-5 gap-y-2 text-[12px] text-ash">
            {trust.map((item, i) => (
              <li key={i} className="flex items-center gap-1.5">
                <span className="h-1 w-1 rounded-full bg-ash/50" aria-hidden="true" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Product showcase — clean panel, no browser chrome */}
        <div className="relative mx-auto mt-16 max-w-5xl md:mt-24">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-10 top-6 bottom-6 rounded-[3rem] bg-[radial-gradient(60%_60%_at_50%_45%,color-mix(in_srgb,var(--accent-blue)_18%,transparent),transparent_70%)] blur-3xl"
          />

          <div className="relative overflow-hidden rounded-[1.75rem] bg-card shadow-[0_2px_10px_rgba(0,0,0,0.04),0_50px_110px_-45px_rgba(0,0,0,0.4)] ring-1 ring-black/[0.04] dark:ring-white/[0.08]">
            <div className="flex flex-wrap items-center justify-between gap-3 px-6 pt-6 sm:px-8">
              <span className="text-[13px] font-medium text-ash">{t.hero.mockup.liveTitle}</span>

              {/* Segmented control */}
              <div className="inline-flex items-center gap-1 rounded-full bg-surface-muted p-1">
                {(
                  [
                    { id: "overview" as const, label: t.hero.mockup.tabGrowth },
                    { id: "tasks" as const, label: t.hero.mockup.tabTasks },
                  ]
                ).map((tab) => (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => setActiveTab(tab.id)}
                    aria-pressed={activeTab === tab.id}
                    className={`cursor-pointer rounded-full px-3.5 py-1.5 text-[12px] font-medium transition-colors ${
                      activeTab === tab.id ? "bg-card text-ink shadow-sm" : "text-ash hover:text-ink"
                    }`}
                  >
                    {tab.label}
                  </button>
                ))}
              </div>
            </div>

            <div className="px-5 pb-6 pt-4 sm:px-8 sm:pb-8">
              {/* Chart */}
              <div className="relative h-52 w-full sm:h-72">
                <svg
                  viewBox="0 0 600 240"
                  className="h-full w-full"
                  preserveAspectRatio="none"
                  role="img"
                  aria-label={t.hero.mockup.liveTitle}
                >
                  <defs>
                    <linearGradient id="heroArea" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="var(--accent-blue)" stopOpacity="0.16" />
                      <stop offset="100%" stopColor="var(--accent-blue)" stopOpacity="0" />
                    </linearGradient>
                  </defs>

                  {[80, 160].map((y) => (
                    <line
                      key={y}
                      x1="0"
                      y1={y}
                      x2="600"
                      y2={y}
                      stroke="currentColor"
                      strokeWidth="1"
                      className="text-hairline"
                    />
                  ))}

                  <path
                    d="M 0 196 C 70 190 110 160 170 150 C 240 138 280 158 340 120 C 400 82 450 92 510 58 C 545 38 572 30 600 24 L 600 240 L 0 240 Z"
                    fill="url(#heroArea)"
                  />
                  <path
                    className="chart-line-anim text-accent-blue"
                    d="M 0 196 C 70 190 110 160 170 150 C 240 138 280 158 340 120 C 400 82 450 92 510 58 C 545 38 572 30 600 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2.5"
                    strokeLinecap="round"
                  />
                  <circle cx="600" cy="24" r="4.5" className="fill-accent-blue" />
                </svg>
              </div>

              {/* Foot metrics */}
              <div className="mt-6 flex flex-wrap items-end justify-between gap-4 border-t border-hairline pt-6">
                <div>
                  <p className="text-[12px] text-ash">{t.hero.mockup.thisWeek}</p>
                  <p className="mt-1 font-heading text-[40px] font-semibold leading-none tracking-[-0.03em] text-ink">
                    +24.8%
                  </p>
                </div>
                <p className="max-w-[17rem] text-end text-[12px] leading-relaxed text-ash">
                  {t.hero.mockup.acceleration}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
