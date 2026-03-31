export type HostPlatform = "macos" | "windows" | "linux" | "unknown";

export type PrimaryModifierLabel = "Cmd" | "Ctrl";

export interface NativeAdapterSlot {
  enabled: boolean;
  implemented: boolean;
  entry: string;
  notes: string;
}

export interface AppCapabilities {
  runtime: {
    engine: "bun";
    desktop: "electrobun";
  };
  host: {
    platform: HostPlatform;
    rawPlatform: string;
    arch: string;
  };
  window: {
    titleBarStyle: "hiddenInset" | "hidden";
    usesNativeWindowControls: boolean;
    needsCustomWindowControls: boolean;
    supportsTransparentWindow: boolean;
  };
  input: {
    primaryModifierLabel: PrimaryModifierLabel;
  };
  native: {
    js: NativeAdapterSlot;
    ffi: NativeAdapterSlot;
    sidecar: NativeAdapterSlot;
  };
}

export interface LegacyPlatformInfo {
  platform: string;
  arch: string;
}
