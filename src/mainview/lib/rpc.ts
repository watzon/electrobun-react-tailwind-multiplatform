import { Electroview } from "electrobun/view";
import type { AppRPCSchema } from "../../shared/rpc-schema";

/**
 * Browser-side RPC connection to the bun main process.
 * Initialized once at app startup.
 */
const rpc = Electroview.defineRPC<AppRPCSchema>({
  handlers: {
    requests: {},
    messages: {},
  },
});

const electroview = new Electroview({ rpc });

export { electroview, rpc };
