import { useLanguage } from "@/context/language-context"

export function Partners() {
  const { t } = useLanguage()

  return (
    <section className="relative border-y border-black/[0.05] dark:border-white/[0.06] bg-slate-50/50 dark:bg-[#070A12]/60 py-8 transition-colors duration-300" style={{ paddingLeft: "6vw", paddingRight: "6vw" }}>
      <div className="mx-auto max-w-7xl">
        <div className="flex items-center justify-center gap-2 mb-6">
          <span className="h-px w-6 bg-slate-300 dark:bg-slate-700" />
          <p className="font-mono text-[11px] uppercase tracking-widest text-slate-400 dark:text-slate-500 text-center">
            {t.partners.heading}
          </p>
          <span className="h-px w-6 bg-slate-300 dark:bg-slate-700" />
        </div>

        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6 items-center justify-center">
          {t.partners.brands.map((brand, idx) => (
            <div
              key={idx}
              className="group flex flex-col items-center justify-center rounded-xl p-2.5 transition-all duration-200"
            >
              <div className="flex h-11 w-full items-center justify-center rounded-lg border border-black/[0.06] dark:border-white/[0.06] bg-white/70 dark:bg-white/[0.02] backdrop-blur-xs group-hover:border-blue-500/30 dark:group-hover:border-cyan-400/40 group-hover:bg-white dark:group-hover:bg-white/[0.05] group-hover:shadow-xs transition-all">
                <span className="font-heading text-xs sm:text-sm font-bold tracking-tight text-slate-700 dark:text-slate-300 group-hover:text-blue-600 dark:group-hover:text-cyan-300 transition-colors">
                  {brand.name}
                </span>
              </div>
              <span className="mt-1 font-mono text-[9px] text-slate-400 dark:text-slate-600 group-hover:text-slate-500 dark:group-hover:text-slate-400">
                {brand.tag}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
