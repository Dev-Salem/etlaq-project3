import { useState, useEffect } from "react"
import { Menu, X, Sun, Moon } from "lucide-react"
import { useTheme } from "@/context/theme-context"
import { useLanguage } from "@/context/language-context"

interface NavbarProps {
  onOpenTrial: () => void
}

export function Navbar({ onOpenTrial }: NavbarProps) {
  const [isScrolled, setIsScrolled] = useState(false)
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const { resolvedTheme, toggleTheme } = useTheme()
  const { isEn, toggleLanguage, t } = useLanguage()

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 8)
    }
    handleScroll()
    window.addEventListener("scroll", handleScroll, { passive: true })
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  const navLinks = [
    { label: t.nav.features, href: "#features" },
    { label: t.nav.howItWorks, href: "#showcase" },
    { label: t.nav.testimonials, href: "#testimonials" },
    { label: t.nav.pricing, href: "#pricing" },
    { label: t.nav.faq, href: "#faq" },
  ]

  return (
    <header
      className={`sticky top-0 z-40 w-full backdrop-blur-xl transition-colors duration-300 ${
        isScrolled
          ? "border-b border-hairline bg-background/75"
          : "border-b border-transparent bg-background/50"
      }`}
    >
      <div className="page-shell flex h-11 items-center justify-between gap-6">
        {/* Wordmark */}
        <a href="#top" className="shrink-0 text-ink transition-opacity hover:opacity-60">
          <span className="font-heading text-[17px] font-semibold tracking-[-0.02em]">
            {t.nav.brandName}
          </span>
        </a>

        {/* Desktop links */}
        <nav className="hidden items-center gap-9 text-[12px] font-normal text-ink/80 md:flex">
          {navLinks.map((link) => (
            <a key={link.href} href={link.href} className="transition-opacity hover:opacity-60">
              {link.label}
            </a>
          ))}
        </nav>

        {/* Desktop controls */}
        <div className="hidden items-center gap-4 md:flex">
          <button
            type="button"
            onClick={toggleLanguage}
            className="text-[12px] text-ink/80 transition-opacity hover:opacity-60"
            aria-label={t.nav.langSwitchLabel}
            title={t.nav.langSwitchLabel}
          >
            {t.nav.switchLangTarget}
          </button>

          <button
            type="button"
            onClick={toggleTheme}
            className="flex h-6 w-6 items-center justify-center text-ink/80 transition-opacity hover:opacity-60"
            aria-label={resolvedTheme === "dark" ? t.nav.themeToggleDark : t.nav.themeToggleLight}
            title={resolvedTheme === "dark" ? t.nav.themeToggleDark : t.nav.themeToggleLight}
          >
            {resolvedTheme === "dark" ? <Sun className="h-3.5 w-3.5" /> : <Moon className="h-3.5 w-3.5" />}
          </button>

          <a
            href="#pricing"
            className="text-[12px] text-ink/80 transition-opacity hover:opacity-60"
          >
            {t.nav.login}
          </a>

          <button
            onClick={onOpenTrial}
            type="button"
            className="btn-cta cursor-pointer px-3.5 py-1.5 text-[12px]"
          >
            <span>{t.nav.cta}</span>
          </button>
        </div>

        {/* Mobile controls */}
        <div className="flex items-center gap-3 md:hidden">
          <button
            type="button"
            onClick={toggleLanguage}
            className="text-[12px] text-ink/80 transition-opacity hover:opacity-60"
            aria-label={t.nav.langSwitchLabel}
          >
            {isEn ? "عربي" : "EN"}
          </button>

          <button
            type="button"
            onClick={toggleTheme}
            className="flex h-7 w-7 items-center justify-center text-ink/80 transition-opacity hover:opacity-60"
            aria-label={resolvedTheme === "dark" ? t.nav.themeToggleDark : t.nav.themeToggleLight}
          >
            {resolvedTheme === "dark" ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
          </button>

          <button
            type="button"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="flex h-7 w-7 items-center justify-center text-ink transition-opacity hover:opacity-60"
            aria-label={mobileMenuOpen ? "إغلاق القائمة" : "فتح القائمة"}
            aria-expanded={mobileMenuOpen}
          >
            {mobileMenuOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {/* Mobile drawer */}
      {mobileMenuOpen && (
        <div className="border-t border-hairline bg-background/95 backdrop-blur-2xl md:hidden animate-in fade-in slide-in-from-top-2 duration-200">
          <nav className="page-shell flex flex-col py-2">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className="border-b border-hairline py-3.5 text-[17px] font-medium text-ink transition-opacity last:border-b-0 hover:opacity-60"
              >
                {link.label}
              </a>
            ))}

            <button
              onClick={() => {
                setMobileMenuOpen(false)
                onOpenTrial()
              }}
              type="button"
              className="btn-cta mt-5 w-full cursor-pointer py-3 text-sm"
            >
              <span>{t.nav.mobileCta}</span>
            </button>
          </nav>
        </div>
      )}
    </header>
  )
}
