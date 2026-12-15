import { createRouter } from "@tanstack/react-router"

import {
  RouteError,
  RouteNotFound,
  RoutePending,
} from "./components/route-states"
import { routeTree } from "./routeTree.gen"

export function getRouter() {
  return createRouter({
    routeTree,
    scrollRestoration: true,
    defaultPreload: "intent",
    defaultPreloadStaleTime: 0,
    defaultPendingComponent: RoutePending,
    defaultPendingMs: 180,
    defaultNotFoundComponent: RouteNotFound,
    defaultErrorComponent: RouteError,
  })
}

declare module "@tanstack/react-router" {
  interface Register {
    router: ReturnType<typeof getRouter>
  }
}
