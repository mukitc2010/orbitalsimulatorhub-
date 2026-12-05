/** Run work on the first tap or key, so it stays off the load path that sets time to interactive. */
export function afterFirstInteraction(run: () => void): () => void {
  let done = false;
  const start = () => {
    if (done) return;
    done = true;
    window.removeEventListener("pointerdown", start);
    window.removeEventListener("keydown", start);
    run();
  };
  window.addEventListener("pointerdown", start, { once: true });
  window.addEventListener("keydown", start, { once: true });
  return () => {
    window.removeEventListener("pointerdown", start);
    window.removeEventListener("keydown", start);
  };
}
