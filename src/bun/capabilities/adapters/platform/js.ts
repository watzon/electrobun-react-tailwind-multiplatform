import type { AppCapabilities, HostPlatform } from "../../../../shared/platform";
import type { PlatformAdapter } from "../../contracts/platform";

function normalizePlatform(rawPlatform: NodeJS.Platform): HostPlatform {
  switch (rawPlatform) {
    case "darwin":
      return "macos";
    case "win32":
      return "windows";
    case "linux":
      return "linux";
    default:
      return "unknown";
  }
}

export class JsPlatformAdapter implements PlatformAdapter {
  readonly kind = "js" as const;

  getCapabilities(): AppCapabilities {
    const rawPlatform = process.platform;
    const platform = normalizePlatform(rawPlatform);
    const usesNativeWindowControls = platform === "macos";

    return {
      runtime: {
        engine: "bun",
        desktop: "electrobun",
      },
      host: {
        platform,
        rawPlatform,
        arch: process.arch,
      },
      window: {
        titleBarStyle: usesNativeWindowControls ? "hiddenInset" : "hidden",
        usesNativeWindowControls,
        needsCustomWindowControls: !usesNativeWindowControls,
        supportsTransparentWindow: true,
      },
      input: {
        primaryModifierLabel: platform === "macos" ? "Cmd" : "Ctrl",
      },
      native: {
        js: {
          enabled: true,
          implemented: true,
          entry: "src/bun/capabilities/adapters/platform/js.ts",
          notes: "Default implementation used by the template.",
        },
        ffi: {
          enabled: false,
          implemented: false,
          entry: "src/bun/capabilities/adapters/platform/ffi.ts",
          notes: "Slot for a small in-process native adapter via Bun FFI. See src/bun/native/README.md.",
        },
        sidecar: {
          enabled: false,
          implemented: false,
          entry: "src/bun/capabilities/adapters/platform/sidecar.ts",
          notes: "Slot for a heavier native helper process with IPC. See src/bun/native/README.md.",
        },
      },
    };
  }
}
