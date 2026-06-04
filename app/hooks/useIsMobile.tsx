"use client";

import { useEffect, useState } from "react";

// Small utility hook to detect mobile viewport. Uses matchMedia when available
// and falls back to window.innerWidth for older browsers. Breakpoint matches
// Tailwind's `sm` (640px) so mobile is <640px.
export default function useIsMobile(breakpoint = 640) {
  const [isMobile, setIsMobile] = useState<boolean>(() => {
    if (typeof window === "undefined") return false;
    return window.innerWidth < breakpoint;
  });

  useEffect(() => {
    if (typeof window === "undefined" || typeof window.matchMedia === "undefined") {
      const onResize = () => setIsMobile(window.innerWidth < breakpoint);
      window.addEventListener("resize", onResize);
      return () => window.removeEventListener("resize", onResize);
    }

    const mq = window.matchMedia(`(max-width: ${breakpoint - 1}px)`);
    const handler = (ev: MediaQueryListEvent | MediaQueryList) => setIsMobile(ev.matches);
    // Old and new event APIs
    if (typeof mq.addEventListener === "function") mq.addEventListener("change", handler as any);
    else mq.addListener(handler as any);

    // initialize
    setIsMobile(mq.matches);

    return () => {
      if (typeof mq.removeEventListener === "function") mq.removeEventListener("change", handler as any);
      else mq.removeListener(handler as any);
    };
  }, [breakpoint]);

  return isMobile;
}
