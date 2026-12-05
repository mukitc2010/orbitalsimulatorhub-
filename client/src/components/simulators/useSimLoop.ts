import { useEffect, useRef, type RefObject } from "react";

/** Runs a frame loop only while the element is on screen and the tab is visible. */
export function useSimLoop(
  ref: RefObject<HTMLElement | null>,
  onFrame: (dtSeconds: number) => void,
  playing: boolean,
) {
  const callback = useRef(onFrame);
  callback.current = onFrame;

  useEffect(() => {
    const node = ref.current;
    if (!node) return;
    let visible = true;
    let raf = 0;
    let last = performance.now();
    const observer = new IntersectionObserver((entries) => {
      visible = entries.some((entry) => entry.isIntersecting);
    });
    observer.observe(node);
    const loop = (now: number) => {
      raf = requestAnimationFrame(loop);
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;
      if (!playing || !visible || document.hidden) return;
      callback.current(dt);
    };
    raf = requestAnimationFrame(loop);
    return () => {
      cancelAnimationFrame(raf);
      observer.disconnect();
    };
  }, [playing, ref]);
}
