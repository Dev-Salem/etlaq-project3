import { useState } from "react"
import { createFileRoute } from "@tanstack/react-router"
import { toast } from "sonner"
import { useLanguage } from "@/context/language-context"

import { Navbar } from "@/components/product/navbar"
import { Hero } from "@/components/product/hero"
import { Clients } from "@/components/product/clients"
import { Features } from "@/components/product/features"
import { StoryShowcase } from "@/components/product/story-showcase"
import { Testimonials } from "@/components/product/testimonials"
import { Pricing } from "@/components/product/pricing"
import { Faq } from "@/components/product/faq"
import { FinalCta } from "@/components/product/final-cta"
import { Footer } from "@/components/product/footer"
import { DemoModal } from "@/components/product/demo-modal"
import { TrialModal } from "@/components/product/trial-modal"

export const Route = createFileRoute("/")({
  component: HomeRoute,
})

function HomeRoute() {
  const { t, isEn } = useLanguage()
  const [videoModalOpen, setVideoModalOpen] = useState(false)
  const [trialModalOpen, setTrialModalOpen] = useState(false)
  const [selectedPlan, setSelectedPlan] = useState(() => (isEn ? "Professional" : "الاحترافية"))

  const handleOpenTrialWithPlan = (plan: string) => {
    setSelectedPlan(plan)
    setTrialModalOpen(true)
  }

  const handleTrialSuccess = (data: { name: string; email: string; company: string; plan: string }) => {
    const toastInfo = t.toasts.welcome(data.name, data.company, data.plan, data.email)
    toast.success(toastInfo.title, {
      description: toastInfo.description,
      duration: 5000,
    })
  }

  const handleFinalCtaSuccess = (email: string) => {
    const toastInfo = t.toasts.ctaSuccess(email)
    toast.success(toastInfo.title, {
      description: toastInfo.description,
      duration: 5000,
    })
  }

  const handleSelectFeature = (title: string) => {
    const toastInfo = t.toasts.featureExplore(title)
    toast.info(toastInfo.title, {
      description: toastInfo.description,
      duration: 3500,
    })
  }

  return (
    <div className="relative min-h-dvh bg-background font-sans text-foreground antialiased selection:bg-accent-blue/20 transition-colors duration-300">
      {/* Sticky Top Navbar */}
      <div className="relative z-40">
        <Navbar onOpenTrial={() => setTrialModalOpen(true)} />
      </div>

      {/* Main Landing Page Stream */}
      <main id="main-content" className="relative z-10">
        {/* Editorial hero with product showcase */}
        <Hero
          onOpenVideo={() => setVideoModalOpen(true)}
          onOpenTrial={() => setTrialModalOpen(true)}
        />

        {/* Commitment to Satisfaction - Our Clients Section */}
        <Clients />

        {/* Feature tiles with category filter */}
        <Features onSelectFeature={handleSelectFeature} />

        {/* Dark product story & capability switcher */}
        <StoryShowcase />

        {/* Social Proof & Metrics */}
        <Testimonials />

        {/* Transparent Minimalist Pricing */}
        <Pricing onSelectPlan={handleOpenTrialWithPlan} />

        {/* Minimalist FAQ Accordion */}
        <Faq />

        {/* Closing conversion banner */}
        <FinalCta onSuccess={handleFinalCtaSuccess} />
      </main>

      {/* Quiet footer with grouped links */}
      <div className="relative z-10">
        <Footer />
      </div>

      {/* Interactive 2-minute walkthrough demo */}
      <DemoModal
        isOpen={videoModalOpen}
        onClose={() => setVideoModalOpen(false)}
        onStartTrial={() => setTrialModalOpen(true)}
      />

      {/* Free Trial Registration Modal */}
      <TrialModal
        isOpen={trialModalOpen}
        preselectedPlan={selectedPlan}
        onClose={() => setTrialModalOpen(false)}
        onSuccess={handleTrialSuccess}
      />
    </div>
  )
}
