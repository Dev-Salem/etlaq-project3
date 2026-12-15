import { useState, FormEvent } from "react"
import { ArrowLeft, ArrowRight, CheckCircle2 } from "lucide-react"
import { useLanguage } from "@/context/language-context"

interface FinalCtaProps {
  onSuccess: (email: string) => void
}

export function FinalCta({ onSuccess }: FinalCtaProps) {
  const { t, isRtl } = useLanguage()
  const ForwardArrow = isRtl ? ArrowLeft : ArrowRight
  const [email, setEmail] = useState("")
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [isSubmitted, setIsSubmitted] = useState(false)
  const [errorMsg, setErrorMsg] = useState("")

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault()
    if (!email || !email.includes("@")) {
      setErrorMsg(t.finalCta.errorValidEmail)
      return
    }

    setErrorMsg("")
    setIsSubmitting(true)
    setTimeout(() => {
      setIsSubmitting(false)
      setIsSubmitted(true)
      onSuccess(email)
    }, 600)
  }

  return (
    <section id="end" className="section-canvas pb-20 pt-4 md:pb-28">
      <div className="page-shell">
        <div className="relative overflow-hidden rounded-[1.75rem] bg-[#1d1d1f] px-6 py-16 text-center text-white md:px-14 md:py-24 dark:bg-[#0a0a0a]">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 -top-24 h-64 bg-[radial-gradient(50%_100%_at_50%_0%,rgba(41,151,255,0.22),transparent_70%)]"
          />
          <div className="relative mx-auto max-w-2xl">
            <span className="text-[12px] font-medium tracking-[0.12em] text-[#2997ff]">{t.finalCta.badge}</span>

            <h2 className="mt-3 font-heading text-[clamp(2rem,4.5vw,3rem)] font-semibold">
              {t.finalCta.title}
            </h2>

            <p className="mx-auto mt-4 max-w-xl text-[17px] leading-relaxed text-white/60 sm:text-[19px]">
              {t.finalCta.subtitle}
            </p>

            <div className="mt-9">
              {isSubmitted ? (
                <div className="mx-auto flex max-w-md items-center justify-center gap-3 rounded-2xl bg-white/10 p-4 text-start text-white">
                  <CheckCircle2 className="h-5 w-5 shrink-0 text-[#30d158]" aria-hidden="true" />
                  <div>
                    <div className="text-sm font-semibold">{t.finalCta.successTitle}</div>
                    <div className="text-xs text-white/70">{t.finalCta.successDesc(email)}</div>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="mx-auto max-w-lg">
                  <div className="flex flex-col gap-2 sm:flex-row sm:items-center">
                    <label htmlFor="final-cta-email" className="sr-only">
                      {t.finalCta.emailPlaceholder}
                    </label>
                    <input
                      id="final-cta-email"
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder={t.finalCta.emailPlaceholder}
                      required
                      className="w-full rounded-full border border-white/15 bg-white/[0.08] px-5 py-3 text-sm text-white placeholder:text-white/40 focus:border-[#2997ff] focus:outline-none"
                    />
                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className="btn-cta w-full shrink-0 cursor-pointer px-6 py-3 text-sm group disabled:opacity-70 sm:w-auto"
                    >
                      {isSubmitting ? (
                        <span>{t.finalCta.processing}</span>
                      ) : (
                        <>
                          <span>{t.finalCta.buttonText}</span>
                          <ForwardArrow
                            className={`h-4 w-4 transition-transform ${isRtl ? "group-hover:-translate-x-1" : "group-hover:translate-x-1"}`}
                          />
                        </>
                      )}
                    </button>
                  </div>
                  {errorMsg && <p className="mt-2 text-xs text-[#ff453a]">{errorMsg}</p>}
                </form>
              )}
            </div>

            <ul className="mx-auto mt-8 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-[12px] text-white/50">
              <li>{t.finalCta.cancelAnytime}</li>
              <li>{t.finalCta.support247}</li>
              <li>{t.finalCta.noCardTrial}</li>
            </ul>
          </div>
        </div>
      </div>
    </section>
  )
}
