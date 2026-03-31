import { useCallback, useEffect, useState } from "react";
import { rpc } from "@/lib/rpc";

interface WindowControls {
  isMaximized: boolean;
  close: () => void;
  minimize: () => void;
  toggleMaximize: () => void;
}

/**
 * Provides window control actions (close, minimize, maximize)
 * via RPC to the bun main process, plus maximized state tracking.
 */
export function useWindowControls(): WindowControls {
  const [isMaximized, setIsMaximized] = useState(false);

  useEffect(() => {
    let cancelled = false;
    void rpc.request["window:isMaximized"](undefined).then((res) => {
      if (!cancelled) setIsMaximized(res.maximized);
    });
    return () => {
      cancelled = true;
    };
  }, []);

  const close = useCallback(() => {
    void rpc.request["window:close"](undefined);
  }, []);

  const minimize = useCallback(() => {
    void rpc.request["window:minimize"](undefined);
  }, []);

  const toggleMaximize = useCallback(() => {
    void rpc.request["window:maximize"](undefined).then((res) => {
      setIsMaximized(res.maximized);
    });
  }, []);

  return { isMaximized, close, minimize, toggleMaximize };
}
