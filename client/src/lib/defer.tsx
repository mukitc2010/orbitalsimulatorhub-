import { useEffect, useState, type ReactNode } from "react";

/** Paints children after the first frame so they do not delay the LCP element. */
export function Deferred({ children }: { children: ReactNode }) {
  const [show, setShow] = useState(false);
  useEffect(() => {
    const run = () => setShow(true);
    if (typeof requestIdleCallback === "function") {
      const id = requestIdleCallback(run, { timeout: 1500 });
      return () => cancelIdleCallback(id);
    }
    const id = setTimeout(run, 1);
    return () => clearTimeout(id);
  }, []);
  return show ? children : null;
}
