import type { AppCapabilities, LegacyPlatformInfo } from "../../../shared/platform";
import { JsPlatformAdapter } from "../adapters/platform/js";
import type { PlatformAdapter } from "../contracts/platform";

export class PlatformService {
  constructor(private readonly adapter: PlatformAdapter = new JsPlatformAdapter()) {}

  getCapabilities(): AppCapabilities {
    return this.adapter.getCapabilities();
  }

  getLegacyPlatformInfo(): LegacyPlatformInfo {
    const capabilities = this.getCapabilities();
    return {
      platform: capabilities.host.rawPlatform,
      arch: capabilities.host.arch,
    };
  }
}
