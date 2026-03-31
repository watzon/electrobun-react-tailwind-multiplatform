/**
 * Shared RPC schema between the bun main process and the webview renderer.
 * Both sides import this type so the contract stays in sync.
 *
 * We import from `electrobun/bun` for the type — both the bun and
 * view entry points re-export the same `ElectrobunRPCSchema` from
 * the shared rpc module, so the type is structurally identical.
 */
import type { ElectrobunRPCSchema } from "electrobun/bun";
import type { AppCapabilities } from "./platform";

export interface AppRPCSchema extends ElectrobunRPCSchema {
  /**
   * Requests handled by the bun (main) process,
   * called from the webview (renderer).
   */
  bun: {
    requests: {
      "window:close": { params: undefined; response: undefined };
      "window:minimize": { params: undefined; response: undefined };
      "window:maximize": { params: undefined; response: { maximized: boolean } };
      "window:isMaximized": { params: undefined; response: { maximized: boolean } };
      "platform:capabilities": {
        params: undefined;
        response: AppCapabilities;
      };
      "platform:info": {
        params: undefined;
        response: { platform: string; arch: string };
      };
    };
    messages: Record<string, never>;
  };

  /**
   * Requests handled by the webview (renderer),
   * called from the bun (main) process.
   */
  webview: {
    requests: Record<string, never>;
    messages: Record<string, never>;
  };
}
