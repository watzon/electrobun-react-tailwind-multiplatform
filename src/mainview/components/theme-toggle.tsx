import { Monitor, Moon, Sun } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import { useTheme } from "@/components/theme-provider";

/**
 * Cycles through light → dark → system themes on click.
 * Shows Moon in light mode, Sun in dark mode, Monitor in system mode.
 */
export function ThemeToggle() {
  const { theme, setTheme } = useTheme();

  function cycle() {
    const order: Array<"light" | "dark" | "system"> = [
      "light",
      "dark",
      "system",
    ];
    const idx = order.indexOf(theme);
    const next = order[(idx + 1) % order.length];
    if (next !== undefined) {
      setTheme(next);
    }
  }

  return (
    <Tooltip>
      <TooltipTrigger asChild>
        <Button
          variant="ghost"
          size="icon"
          onClick={cycle}
          className="size-8"
        >
          {theme === "light" ? (
            <Moon className="size-4" />
          ) : theme === "dark" ? (
            <Sun className="size-4" />
          ) : (
            <Monitor className="size-4" />
          )}
          <span className="sr-only">Toggle theme</span>
        </Button>
      </TooltipTrigger>
      <TooltipContent side="right">
        Theme: {theme}
      </TooltipContent>
    </Tooltip>
  );
}
