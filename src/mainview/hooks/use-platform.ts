import { useCapabilities } from "./platform/use-capabilities";

interface PlatformInfo {
  os: "darwin" | "win32" | "linux" | "unknown";
  arch: string;
  /** True when running on macOS — native traffic lights are present. */
  isMac: boolean;
  /** True when custom window controls are needed (Windows/Linux). */
  needsCustomControls: boolean;
}

const defaultPlatform: PlatformInfo = {
  os: "unknown",
  arch: "unknown",
  isMac: false,
  needsCustomControls: false,
};

/**
 * Fetches platform info from the bun main process via RPC.
 * Returns a stable default until the first response arrives.
 */
export function usePlatform(): PlatformInfo {
  const capabilities = useCapabilities();

  switch (capabilities.host.rawPlatform) {
    case "darwin":
    case "win32":
    case "linux":
      return {
        os: capabilities.host.rawPlatform,
        arch: capabilities.host.arch,
        isMac: capabilities.window.usesNativeWindowControls,
        needsCustomControls: capabilities.window.needsCustomWindowControls,
      };
    default:
      return defaultPlatform;
  }
}
