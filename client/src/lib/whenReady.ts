import { useEffect, useRef, useState } from "react";

/** Become true on idle, or when `target` nears the viewport, whichever happens first. */
export function useWhenReady(target: () => Element | null): boolean {
  const targetRef = useRef(target);
  targetRef.current = target;
  const [ready, setReady] = useState(false);
  useEffect(() => {
    let cancel = false;
    const start = () => {
      if (!cancel) setReady(true);
    };
    let idle = 0;
    let timer = 0;
    if (typeof requestIdleCallback === "function") idle = requestIdleCallback(start, { timeout: 1500 });
    else timer = window.setTimeout(start, 1500);
    const element = targetRef.current();
    let observer: IntersectionObserver | undefined;
    if (element && typeof IntersectionObserver === "function") {
      observer = new IntersectionObserver(
        (entries) => {
          if (entries.some((entry) => entry.isIntersecting)) start();
        },
        { rootMargin: "400px" },
      );
      observer.observe(element);
    }
    return () => {
      cancel = true;
      if (idle) cancelIdleCallback(idle);
      if (timer) window.clearTimeout(timer);
      observer?.disconnect();
    };
  }, []);
  return ready;
}
