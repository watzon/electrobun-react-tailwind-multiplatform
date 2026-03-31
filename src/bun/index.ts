import { BrowserView, BrowserWindow, Updater } from "electrobun/bun";
import type { AppRPCSchema } from "../shared/rpc-schema";
import { PlatformService } from "./capabilities/services/platform-service";

const DEV_SERVER_PORT = "5176";
const DEV_SERVER_URL = `http://localhost:${DEV_SERVER_PORT}`;

const platformService = new PlatformService();

// ── Dev server detection ────────────────────────────────────────────
async function getMainViewUrl(): Promise<string> {
  const channel = await Updater.localInfo.channel();
  if (channel === "dev") {
    try {
      await fetch(DEV_SERVER_URL, { method: "HEAD" });
      console.log(`HMR enabled: Using Vite dev server at ${DEV_SERVER_URL}`);
      return DEV_SERVER_URL;
    } catch {
      console.log(
        "Vite dev server not running. Run 'bun run dev:hmr' for HMR support.",
      );
    }
  }
  return "views://mainview/index.html";
}

// ── Window ref (set after creation, used by RPC handlers) ───────────
let mainWindowRef: BrowserWindow | null = null;

function getMainWindow(): BrowserWindow {
  if (!mainWindowRef) {
    throw new Error("Main window not yet created");
  }
  return mainWindowRef;
}

// ── RPC handler ─────────────────────────────────────────────────────
const rpc = BrowserView.defineRPC<AppRPCSchema>({
  handlers: {
    requests: {
      "window:close": () => {
        getMainWindow().close();
        return undefined;
      },
      "window:minimize": () => {
        getMainWindow().minimize();
        return undefined;
      },
      "window:maximize": () => {
        const win = getMainWindow();
        if (win.isMaximized()) {
          win.unmaximize();
        } else {
          win.maximize();
        }
        return { maximized: win.isMaximized() };
      },
      "window:isMaximized": () => {
        return { maximized: getMainWindow().isMaximized() };
      },
      "platform:capabilities": () => {
        return platformService.getCapabilities();
      },
      "platform:info": () => {
        return platformService.getLegacyPlatformInfo();
      },
    },
    messages: {},
  },
});

// ── Create the main application window ──────────────────────────────
const url = await getMainViewUrl();

mainWindowRef = new BrowserWindow({
  title: "My App",
  url,
  titleBarStyle: platformService.getCapabilities().window.titleBarStyle,
  transparent: platformService.getCapabilities().window.supportsTransparentWindow,
  frame: {
    width: 1100,
    height: 750,
    x: 200,
    y: 200,
  },
  rpc,
});

const capabilities = platformService.getCapabilities();

console.log(
  `My App started (${capabilities.host.platform}/${capabilities.host.arch})`,
);
