import { Outlet, createRootRoute } from "@tanstack/react-router"

import { EtlaqEditBridge } from "@/components/etlaq-edit-bridge"
import { Toaster } from "@/components/ui/sonner"
import { TooltipProvider } from "@/components/ui/tooltip"
import { ThemeProvider } from "@/context/theme-context"
import { LanguageProvider, useLanguage } from "@/context/language-context"

export const Route = createRootRoute({
  component: RootLayout,
})

function SkipToContent() {
  const { t } = useLanguage()
  return (
    <a
      className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:start-4 focus:z-50 focus:rounded-md focus:bg-primary focus:px-4 focus:py-2 focus:text-primary-foreground focus:shadow-lg"
      href="#main-content"
    >
      {t.meta.skipToContent}
    </a>
  )
}

function RootLayout() {
  return (
    <ThemeProvider>
      <LanguageProvider>
        <SkipToContent />
        <TooltipProvider>
          <Outlet />
        </TooltipProvider>
        <Toaster />
        <EtlaqEditBridge />
      </LanguageProvider>
    </ThemeProvider>
  )
}
