import {
  Link,
  useRouter,
  type ErrorComponentProps,
} from "@tanstack/react-router"
import { Button } from "@/components/ui/button"
import { EmptyState } from "@/components/ui/empty-state"
import { Skeleton } from "@/components/ui/skeleton"
import { reportEtlaqError } from "@/instrumentation-client"
import { useEffect } from "react"

const copy = {
  ar: {
    loading: "جارٍ تحميل الصفحة",
    notFoundTitle: "الصفحة غير موجودة",
    notFoundDescription: "لا يتطابق هذا العنوان مع أي صفحة في التطبيق.",
    home: "العودة إلى الرئيسية",
    errorTitle: "تعذّر تحميل الصفحة",
    errorDescription: "حاول مرة أخرى أو عُد إلى الصفحة الرئيسية.",
    retry: "أعد المحاولة",
  },
  en: {
    loading: "Loading page",
    notFoundTitle: "Page not found",
    notFoundDescription: "This address does not match a page in this app.",
    home: "Go to home",
    errorTitle: "Could not load this page",
    errorDescription: "Try again or return to the home page.",
    retry: "Try again",
  },
} as const

function routeCopy() {
  return document.documentElement.lang.toLowerCase().startsWith("ar")
    ? copy.ar
    : copy.en
}

export function RoutePending() {
  const text = routeCopy()
  return (
    <main
      id="main-content"
      className="grid min-h-dvh w-full place-items-center px-4 py-6 sm:px-6"
      role="status"
      aria-label={text.loading}
    >
      <div className="mx-auto w-full max-w-xl">
        <div className="flex flex-col gap-4">
          <Skeleton className="h-8 w-2/3" aria-hidden="true" />
          <Skeleton className="h-24 w-full" aria-hidden="true" />
        </div>
      </div>
    </main>
  )
}

export function RouteNotFound() {
  const text = routeCopy()
  return (
    <main
      id="main-content"
      className="grid min-h-dvh w-full place-items-center px-4 py-6 sm:px-6"
    >
      <div className="mx-auto w-full max-w-xl">
        <section className="rounded-2xl border bg-card p-6 text-card-foreground shadow-sm">
          <EmptyState
            title={text.notFoundTitle}
            description={text.notFoundDescription}
            action={
              <Button asChild>
                <Link to="/">{text.home}</Link>
              </Button>
            }
          />
        </section>
      </div>
    </main>
  )
}

export function RouteError({ error, reset }: ErrorComponentProps) {
  const router = useRouter()
  const text = routeCopy()
  useEffect(() => {
    reportEtlaqError(
      error,
      { boundary: "tanstack-router" },
      { mechanism: "react_error_boundary", handled: true, severity: "error" }
    )
  }, [error])
  return (
    <main
      id="main-content"
      className="grid min-h-dvh w-full place-items-center px-4 py-6 sm:px-6"
    >
      <div className="mx-auto w-full max-w-xl">
        <section className="rounded-2xl border bg-card p-6 text-card-foreground shadow-sm">
          <EmptyState
            title={text.errorTitle}
            description={text.errorDescription}
            action={
              <div className="flex flex-wrap justify-center gap-3">
                <Button
                  onClick={() => {
                    void router.invalidate().then(reset)
                  }}
                >
                  {text.retry}
                </Button>
                <Button variant="outline" asChild>
                  <Link to="/">{text.home}</Link>
                </Button>
              </div>
            }
          />
        </section>
      </div>
    </main>
  )
}
