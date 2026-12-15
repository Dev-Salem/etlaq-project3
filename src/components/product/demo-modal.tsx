import { useState, useEffect } from "react"
import { X, Play, Pause, RotateCcw, CheckCircle, Layers, ArrowLeft, ArrowRight } from "lucide-react"
import { useLanguage } from "@/context/language-context"

interface DemoModalProps {
  isOpen: boolean
  onClose: () => void
  onStartTrial: () => void
}

export function DemoModal({ isOpen, onClose, onStartTrial }: DemoModalProps) {
  const { t, isRtl } = useLanguage()
  const ForwardArrow = isRtl ? ArrowLeft : ArrowRight
  const [activeStep, setActiveStep] = useState(0)
  const [isPlaying, setIsPlaying] = useState(true)
  const [progress, setProgress] = useState(0)

  const steps = t.demoModal.steps

  useEffect(() => {
    if (!isOpen || !isPlaying) return

    const interval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          setActiveStep((step) => (step + 1) % steps.length)
          return 0
        }
        return prev + 3.3
      })
    }, 100)

    return () => clearInterval(interval)
  }, [isOpen, isPlaying, steps.length])

  if (!isOpen) return null

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4 backdrop-blur-md animate-in fade-in duration-200">
      <div
        role="dialog"
        aria-modal="true"
        aria-label={t.demoModal.title}
        className="relative w-full max-w-2xl overflow-hidden rounded-[1.75rem] bg-card text-start shadow-[var(--elevation-overlay)] animate-in fade-in zoom-in-95 duration-200"
      >
        {/* Header */}
        <div className="flex items-start justify-between gap-4 border-b border-hairline px-6 py-4">
          <div>
            <h3 className="font-heading text-[15px] font-semibold text-ink">{t.demoModal.title}</h3>
            <p className="mt-0.5 text-[12px] text-ash">{t.demoModal.subtitle}</p>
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

        <div className="p-6">
          {/* Steps */}
          <div className="grid grid-cols-3 gap-1.5 rounded-full bg-surface-muted p-1">
            {steps.map((st, i) => (
              <button
                key={i}
                type="button"
                onClick={() => {
                  setActiveStep(i)
                  setProgress(0)
                }}
                aria-pressed={activeStep === i}
                className={`cursor-pointer rounded-full px-2 py-2 text-start transition-colors ${
                  activeStep === i ? "bg-card text-ink shadow-sm" : "text-ash hover:text-ink"
                }`}
              >
                <div className="truncate px-1.5 text-[12px] font-medium">{st.title}</div>
                <div className="truncate px-1.5 text-[10px] text-ash">{st.duration}</div>
              </button>
            ))}
          </div>

          {/* Progress */}
          <div className="mt-4 h-1 w-full overflow-hidden rounded-full bg-surface-muted">
            <div
              className="h-full rounded-full bg-accent-blue transition-all duration-100 ease-linear"
              style={{ width: `${progress}%` }}
            />
          </div>

          {/* Step detail */}
          <div className="mt-6 rounded-2xl bg-surface-muted p-5">
            <div className="flex items-center justify-between gap-3">
              <span className="text-[11px] font-medium text-ash">
                {t.demoModal.stepOf(activeStep + 1, steps.length)}
              </span>
              <span className="flex items-center gap-1 text-[11px] font-medium text-emerald-600 dark:text-emerald-400">
                <CheckCircle className="h-3 w-3" aria-hidden="true" />
                <span>{steps[activeStep].metric}</span>
              </span>
            </div>

            <h4 className="mt-3 font-heading text-lg font-semibold text-ink">{steps[activeStep].title}</h4>

            <p className="mt-1.5 text-[13px] leading-relaxed text-ash">{steps[activeStep].description}</p>

            <div className="mt-4 flex items-center gap-2 rounded-xl bg-card px-3 py-2.5 text-[12px] text-ink">
              <Layers className="h-3.5 w-3.5 shrink-0 text-accent-blue" aria-hidden="true" />
              <span>{steps[activeStep].detail}</span>
            </div>
          </div>

          {/* Controls */}
          <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-hairline pt-4">
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => setIsPlaying(!isPlaying)}
                className="flex cursor-pointer items-center gap-1.5 rounded-full bg-surface-muted px-3.5 py-1.5 text-[12px] font-medium text-ink transition-colors hover:bg-hairline/40"
              >
                {isPlaying ? <Pause className="h-3 w-3" /> : <Play className="h-3 w-3" />}
                <span>{isPlaying ? t.demoModal.pause : t.demoModal.resume}</span>
              </button>
              <button
                type="button"
                onClick={() => {
                  setProgress(0)
                  setActiveStep(0)
                }}
                className="flex cursor-pointer items-center gap-1.5 rounded-full bg-surface-muted px-3.5 py-1.5 text-[12px] font-medium text-ink transition-colors hover:bg-hairline/40"
              >
                <RotateCcw className="h-3 w-3" />
                <span>{t.demoModal.restart}</span>
              </button>
            </div>

            <button
              type="button"
              onClick={() => {
                onClose()
                onStartTrial()
              }}
              className="btn-cta cursor-pointer px-4 py-2 text-[12.5px] group"
            >
              <span>{t.demoModal.cta}</span>
              <ForwardArrow
                className={`h-3 w-3 transition-transform ${isRtl ? "group-hover:-translate-x-0.5" : "group-hover:translate-x-0.5"}`}
              />
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}
