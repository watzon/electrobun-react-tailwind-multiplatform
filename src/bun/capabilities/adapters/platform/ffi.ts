import type { AppCapabilities } from "../../../../shared/platform";
import type { PlatformAdapter } from "../../contracts/platform";

/**
 * Example slot for a native adapter loaded through Bun FFI.
 * See `src/bun/native/README.md` for how to wire a real implementation.
 */
export class FfiPlatformAdapter implements PlatformAdapter {
  readonly kind = "ffi" as const;

  getCapabilities(): AppCapabilities {
    throw new Error(
      "FFI platform adapter is an example slot only. See src/bun/native/README.md.",
    );
  }
}
