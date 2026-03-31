import { useEffect, useState } from "react";
import { rpc } from "@/lib/rpc";
import type { AppCapabilities } from "../../../shared/platform";

const defaultCapabilities: AppCapabilities = {
  runtime: {
    engine: "bun",
    desktop: "electrobun",
  },
  host: {
    platform: "unknown",
    rawPlatform: "unknown",
    arch: "unknown",
  },
  window: {
    titleBarStyle: "hidden",
    usesNativeWindowControls: false,
    needsCustomWindowControls: false,
    supportsTransparentWindow: true,
  },
  input: {
    primaryModifierLabel: "Ctrl",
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

export function useCapabilities(): AppCapabilities {
  const [capabilities, setCapabilities] = useState(defaultCapabilities);

  useEffect(() => {
    let cancelled = false;

    void rpc.request["platform:capabilities"](undefined).then((next) => {
      if (!cancelled) {
        setCapabilities(next);
      }
    });

    return () => {
      cancelled = true;
    };
  }, []);

  return capabilities;
}
