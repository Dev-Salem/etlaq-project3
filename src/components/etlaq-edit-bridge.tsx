import { useEffect } from "react"
import { installEditBridgeLoader } from "@/lib/edit-bridge-loader"

export function EtlaqEditBridge() {
  useEffect(() => installEditBridgeLoader(window, document), [])

  return null
}
