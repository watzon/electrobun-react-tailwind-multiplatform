import type { LucideIcon } from "lucide-react";
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import { cn } from "@/lib/utils";

interface NavItemProps {
  icon: LucideIcon;
  label: string;
  active?: boolean;
  onClick?: () => void;
  /** Optional keyboard shortcut hint shown in tooltip */
  shortcut?: string;
  className?: string;
}

/**
 * A single sidebar navigation item with icon + label.
 * Highlights with the sidebar-accent token when active.
 */
export function NavItem({
  icon: Icon,
  label,
  active = false,
  onClick,
  shortcut,
  className,
}: NavItemProps) {
  const button = (
    <button
      type="button"
      onClick={onClick}
      className={cn(
        "flex w-full items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium transition-colors",
        "hover:bg-sidebar-accent hover:text-sidebar-accent-foreground",
        active &&
          "bg-sidebar-accent text-sidebar-accent-foreground",
        !active && "text-sidebar-foreground/70",
        className,
      )}
    >
      <Icon className="size-4 shrink-0" />
      <span className="truncate">{label}</span>
      {shortcut ? (
        <kbd className="ml-auto hidden text-xs text-muted-foreground lg:inline-block">
          {shortcut}
        </kbd>
      ) : null}
    </button>
  );

  if (!shortcut) return button;

  return (
    <Tooltip>
      <TooltipTrigger asChild>{button}</TooltipTrigger>
      <TooltipContent side="right" className="text-xs">
        {label}
        <span className="ml-2 text-muted-foreground">{shortcut}</span>
      </TooltipContent>
    </Tooltip>
  );
}
