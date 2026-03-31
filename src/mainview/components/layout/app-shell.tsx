import { cn } from "@/lib/utils";

/**
 * Electrobun drag region class names.
 * Electrobun uses a JS polyfill (not native -webkit-app-region) that
 * detects these specific class names via element.closest().
 */
const DRAG = "electrobun-webkit-app-region-drag";
const NO_DRAG = "electrobun-webkit-app-region-no-drag";

interface AppShellProps {
  children: React.ReactNode;
  className?: string;
}

/**
 * Root layout shell. Uses the sidebar background as the window surface.
 * The content area is elevated with rounded left corners.
 * NOT a drag region — only the SidebarHeader handles window dragging.
 */
export function AppShell({ children, className }: AppShellProps) {
  return (
    <div
      className={cn(
        "flex h-screen w-screen overflow-hidden rounded-xl bg-sidebar text-sidebar-foreground",
        className,
      )}
    >
      {children}
    </div>
  );
}

interface SidebarProps {
  children: React.ReactNode;
  className?: string;
  /** Width in Tailwind units. Defaults to `w-64` (256px). */
  width?: string;
}

/**
 * Left sidebar panel. Transparent — sits on the window background.
 */
export function Sidebar({
  children,
  className,
  width = "w-64",
}: SidebarProps) {
  return (
    <aside className={cn("flex shrink-0 flex-col", width, className)}>
      {children}
    </aside>
  );
}

interface SidebarHeaderProps {
  children: React.ReactNode;
  className?: string;
  draggable?: boolean;
}

/**
 * Top area of the sidebar. This is the ONLY drag region in the entire
 * window — it replaces the system titlebar for window dragging.
 *
 * Uses Electrobun's class-based drag region detection.
 * Interactive children should be wrapped with `no-drag` class
 * (or use the WindowControls component which handles this).
 */
export function SidebarHeader({
  children,
  className,
  draggable = true,
}: SidebarHeaderProps) {
  return (
    <div
      className={cn(
        "flex shrink-0 select-none flex-col",
        draggable && DRAG,
        className,
      )}
    >
      {children}
    </div>
  );
}

interface SidebarContentProps {
  children: React.ReactNode;
  className?: string;
}

/**
 * Scrollable middle section of the sidebar — holds nav items.
 */
export function SidebarContent({ children, className }: SidebarContentProps) {
  return (
    <nav className={cn("flex-1 overflow-y-auto px-3 py-2", NO_DRAG, className)}>
      {children}
    </nav>
  );
}

interface SidebarFooterProps {
  children: React.ReactNode;
  className?: string;
}

/**
 * Bottom-pinned area of the sidebar — settings, user avatar, etc.
 */
export function SidebarFooter({ children, className }: SidebarFooterProps) {
  return (
    <div className={cn("shrink-0 px-3 py-3", NO_DRAG, className)}>
      {children}
    </div>
  );
}

interface MainContentProps {
  children: React.ReactNode;
  className?: string;
}

/**
 * Main content area. Elevated above the sidebar with rounded left
 * corners and a subtle shadow. NOT a drag region.
 */
export function MainContent({ children, className }: MainContentProps) {
  return (
    <main
      className={cn(
        "relative flex-1 overflow-y-auto rounded-l-xl bg-background shadow-lg",
        NO_DRAG,
        className,
      )}
    >
      {children}
    </main>
  );
}
