import type { AppCapabilities } from "../../../shared/platform";
import { useCapabilities } from "./use-capabilities";

export function toWindowCapabilities(capabilities: AppCapabilities) {
  return {
    titleBarStyle: capabilities.window.titleBarStyle,
    usesNativeWindowControls: capabilities.window.usesNativeWindowControls,
    needsCustomWindowControls: capabilities.window.needsCustomWindowControls,
    supportsTransparentWindow: capabilities.window.supportsTransparentWindow,
  };
}

export function useWindowCapabilities() {
  return toWindowCapabilities(useCapabilities());
}
