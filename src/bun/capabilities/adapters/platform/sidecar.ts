import type { AppCapabilities } from "../../../../shared/platform";
import type { PlatformAdapter } from "../../contracts/platform";

/**
 * Example slot for a native helper process.
 * See `src/bun/native/README.md` for how to wire a real implementation.
 */
export class SidecarPlatformAdapter implements PlatformAdapter {
  readonly kind = "sidecar" as const;

  getCapabilities(): AppCapabilities {
    throw new Error(
      "Sidecar platform adapter is an example slot only. See src/bun/native/README.md.",
    );
  }
}
