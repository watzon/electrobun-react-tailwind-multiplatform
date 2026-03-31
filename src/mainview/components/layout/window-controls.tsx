import { Minus, Square, X } from "lucide-react";
import { cn } from "@/lib/utils";
import { useWindowControls } from "@/hooks/use-window-controls";

interface WindowControlsProps {
  className?: string;
}

/**
 * Custom window control buttons for Windows and Linux.
 * Positioned in the top-left of the sidebar, occupying the same
 * space as macOS traffic lights. Styled as small circular buttons.
 *
 * Must be inside a drag region — uses `no-drag` to stay clickable.
 */
export function WindowControls({ className }: WindowControlsProps) {
  const { close, minimize, toggleMaximize } = useWindowControls();

  const circleBase =
    "inline-flex size-3 items-center justify-center rounded-full transition-colors group";

  return (
    <div
      className={cn("electrobun-webkit-app-region-no-drag flex items-center gap-2", className)}
    >
      <button
        type="button"
        onClick={close}
        className={cn(circleBase, "bg-[#ff5f57] hover:bg-[#ff5f57]/80")}
        aria-label="Close"
      >
        <X className="size-2 text-[#4a0002] opacity-0 transition-opacity hover:opacity-100" />
      </button>
      <button
        type="button"
        onClick={minimize}
        className={cn(circleBase, "bg-[#febc2e] hover:bg-[#febc2e]/80")}
        aria-label="Minimize"
      >
        <Minus className="size-2 text-[#5a3d00] opacity-0 transition-opacity hover:opacity-100" />
      </button>
      <button
        type="button"
        onClick={toggleMaximize}
        className={cn(circleBase, "bg-[#28c840] hover:bg-[#28c840]/80")}
        aria-label="Maximize"
      >
        <Square className="size-1.5 text-[#0a4a00] opacity-0 transition-opacity hover:opacity-100" />
      </button>
    </div>
  );
}
