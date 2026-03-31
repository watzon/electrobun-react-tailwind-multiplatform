import { useState } from "react";
import { Home, Settings } from "lucide-react";
import { TooltipProvider } from "@/components/ui/tooltip";
import { ThemeProvider } from "@/components/theme-provider";
import { ThemeToggle } from "@/components/theme-toggle";
import {
  AppShell,
  MainContent,
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarHeader,
} from "@/components/layout/app-shell";
import { NavItem } from "@/components/layout/nav-item";
import { WindowControls } from "@/components/layout/window-controls";
import { Separator } from "@/components/ui/separator";
import { useCapabilities } from "@/hooks/platform/use-capabilities";
import { toWindowCapabilities } from "@/hooks/platform/use-window-capabilities";

const NAV_ITEMS = [
  { icon: Home, label: "Home", id: "home" },
  { icon: Settings, label: "Settings", id: "settings" },
] as const;

type NavId = (typeof NAV_ITEMS)[number]["id"];

function App() {
  const [activeNav, setActiveNav] = useState<NavId>("home");
  const capabilities = useCapabilities();
  const windowCapabilities = toWindowCapabilities(capabilities);
  const settingsShortcut =
    capabilities.input.primaryModifierLabel === "Cmd" ? "⌘," : "Ctrl,";

  return (
    <ThemeProvider defaultTheme="dark">
      <TooltipProvider delayDuration={300}>
        <AppShell>
            <Sidebar>
              <SidebarHeader>
                {windowCapabilities.needsCustomWindowControls ? (
                  <div className="flex h-10 items-center px-4 pt-2">
                    <WindowControls />
                  </div>
              ) : (
                <div className="h-10" />
              )}

              {/* App branding — replace with your own */}
              <div className="flex items-center gap-3 px-4 py-3">
                <div className="flex size-8 items-center justify-center rounded-lg bg-primary text-primary-foreground">
                  <span className="text-sm font-bold">E</span>
                </div>
                <div className="flex flex-col">
                  <span className="text-sm font-semibold">My App</span>
                  <span className="text-xs text-muted-foreground">v0.1.0</span>
                </div>
              </div>
            </SidebarHeader>

            <Separator className="mx-3 w-auto" />

            <SidebarContent>
              <div className="flex flex-col gap-1">
                {NAV_ITEMS.map((item) => (
                  <NavItem
                    key={item.id}
                    icon={item.icon}
                    label={item.label}
                    active={activeNav === item.id}
                    shortcut={item.id === "settings" ? settingsShortcut : undefined}
                    onClick={() => {
                      setActiveNav(item.id);
                    }}
                  />
                ))}
              </div>
            </SidebarContent>

            <SidebarFooter>
              <div className="flex items-center justify-between">
                <span className="text-xs text-muted-foreground">Theme</span>
                <ThemeToggle />
              </div>
            </SidebarFooter>
          </Sidebar>

          <MainContent>
            <div className="flex h-full flex-col px-8 pt-12">
              <h1 className="text-2xl font-semibold tracking-tight">
                {NAV_ITEMS.find((n) => n.id === activeNav)?.label ?? "Home"}
              </h1>

              {/* Empty state — replace with your content */}
              <div className="flex flex-1 flex-col items-center justify-center pb-20">
                <div className="flex size-12 items-center justify-center rounded-2xl bg-muted">
                  <Home className="size-6 text-muted-foreground" />
                </div>
                <h2 className="mt-4 text-base font-medium">
                  Welcome to your app
                </h2>
                <p className="mt-1 max-w-sm text-center text-sm text-muted-foreground">
                  This is a blank canvas. Start building your views by editing
                  this file.
                </p>
              </div>
            </div>
          </MainContent>
        </AppShell>
      </TooltipProvider>
    </ThemeProvider>
  );
}

export default App;
