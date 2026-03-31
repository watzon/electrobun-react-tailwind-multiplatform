import type { AppCapabilities } from "../../../shared/platform";

export interface PlatformAdapter {
  readonly kind: "js" | "ffi" | "sidecar";
  getCapabilities(): AppCapabilities;
}
