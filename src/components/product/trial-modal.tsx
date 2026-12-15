import { useState, useEffect, FormEvent } from "react"
import { X, ShieldCheck, ArrowLeft, ArrowRight } from "lucide-react"
import { useLanguage } from "@/context/language-context"

interface TrialModalProps {
  isOpen: boolean
  preselectedPlan?: string
  onClose: () => void
  onSuccess: (data: { name: string; email: string; company: string; plan: string }) => void
}

export function TrialModal({ isOpen, preselectedPlan, onClose, onSuccess }: TrialModalProps) {
  const { t, isRtl, isEn } = useLanguage()
  const ForwardArrow = isRtl ? ArrowLeft : ArrowRight
  const defaultPlan = preselectedPlan || (isEn ? "Professional" : "الاحترافية")

  const [name, setName] = useState("")
  const [email, setEmail] = useState("")
  const [company, setCompany] = useState("")
  const [plan, setPlan] = useState(defaultPlan)
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [errorMsg, setErrorMsg] = useState("")

  useEffect(() => {
    if (preselectedPlan) {
      setPlan(preselectedPlan)
    } else {
      setPlan(isEn ? "Professional" : "الاحترافية")
    }
  }, [preselectedPlan, isEn])

  if (!isOpen) return null

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault()
    if (!name.trim() || !email.trim() || !company.trim()) {
      setErrorMsg(t.trialModal.errorRequired)
      return
    }

    if (!email.includes("@")) {
      setErrorMsg(t.trialModal.errorEmail)
      return
    }

    setErrorMsg("")
    setIsSubmitting(true)

    setTimeout(() => {
      setIsSubmitting(false)
      onSuccess({ name, email, company, plan })
      onClose()
    }, 600)
  }

  const fieldClass =
    "w-full rounded-xl border border-hairline bg-surface-muted px-3.5 py-2.5 text-sm text-ink placeholder:text-ash/70 focus:border-accent-blue focus:outline-none"

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4 backdrop-blur-md animate-in fade-in duration-200">
      <div
        role="dialog"
        aria-modal="true"
        aria-label={t.trialModal.title}
        className="relative max-h-[92dvh] w-full max-w-lg overflow-y-auto rounded-[1.75rem] bg-card text-start shadow-[var(--elevation-overlay)] animate-in fade-in zoom-in-95 duration-200"
      >
        <div className="flex items-start justify-between gap-4 border-b border-hairline px-6 py-4">
          <div>
            <h3 className="font-heading text-[15px] font-semibold text-ink">{t.trialModal.title}</h3>
            <p className="mt-0.5 text-[12px] text-ash">{t.trialModal.subtitle}</p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="إغلاق"
            className="flex h-8 w-8 shrink-0 cursor-pointer items-center justify-center rounded-full bg-surface-muted text-ash transition-colors hover:text-ink"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="px-6 py-5">
          <div className="flex flex-col gap-4">
            <div>
              <label htmlFor="trial-name" className="mb-1.5 block text-[12px] font-medium text-ink">
                {t.trialModal.nameLabel}
              </label>
              <input
                id="trial-name"
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder={t.trialModal.namePlaceholder}
                className={fieldClass}
              />
            </div>

            <div>
              <label htmlFor="trial-email" className="mb-1.5 block text-[12px] font-medium text-ink">
                {t.trialModal.emailLabel}
              </label>
              <input
                id="trial-email"
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder={t.trialModal.emailPlaceholder}
                className={fieldClass}
              />
            </div>

            <div>
              <label htmlFor="trial-company" className="mb-1.5 block text-[12px] font-medium text-ink">
                {t.trialModal.companyLabel}
              </label>
              <input
                id="trial-company"
                type="text"
                required
                value={company}
                onChange={(e) => setCompany(e.target.value)}
                placeholder={t.trialModal.companyPlaceholder}
                className={fieldClass}
              />
            </div>

            <div>
              <span className="mb-1.5 block text-[12px] font-medium text-ink">{t.trialModal.planLabel}</span>
              <div className="grid grid-cols-3 gap-1.5 rounded-full bg-surface-muted p-1">
                {t.trialModal.planOptions.map((p) => (
                  <button
                    key={p}
                    type="button"
                    onClick={() => setPlan(p)}
                    aria-pressed={plan === p}
                    className={`cursor-pointer rounded-full px-2 py-1.5 text-[12px] font-medium transition-colors ${
                      plan === p ? "bg-card text-ink shadow-sm" : "text-ash hover:text-ink"
                    }`}
                  >
                    {p}
                  </button>
                ))}
              </div>
            </div>

            {errorMsg && <p className="text-[12px] text-destructive">{errorMsg}</p>}

            <div className="flex items-center gap-2 rounded-xl bg-surface-muted px-3.5 py-2.5 text-[11.5px] text-ash">
              <ShieldCheck className="h-4 w-4 shrink-0 text-emerald-600 dark:text-emerald-400" aria-hidden="true" />
              <span>{t.trialModal.securityBadge}</span>
            </div>

            <button
              type="submit"
              disabled={isSubmitting}
              className="btn-cta mt-1 w-full cursor-pointer py-3 text-[13px] group disabled:opacity-70"
            >
              {isSubmitting ? (
                <span>{t.trialModal.submitting}</span>
              ) : (
                <>
                  <span>{t.trialModal.submitButton}</span>
                  <ForwardArrow
                    className={`h-3.5 w-3.5 transition-transform ${isRtl ? "group-hover:-translate-x-0.5" : "group-hover:translate-x-0.5"}`}
                  />
                </>
              )}
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}
