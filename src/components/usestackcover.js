import { useEffect } from "react";

export default function useStackCover(ref) {
  useEffect(() => {
    const root = ref.current;
    if (!root) return undefined;

    const els = [...root.querySelectorAll(".card")];
    let frame = 0;

    const run = () => {
      frame = 0;
      els.forEach((el, i) => {
        const next = els[i + 1];
        if (!next) { el.style.setProperty("--cover", "0"); return; }
        const a = el.getBoundingClientRect();
        const b = next.getBoundingClientRect();
        const cover = Math.min(1, Math.max(0, (a.bottom - b.top) / a.height));
        el.style.setProperty("--cover", cover.toFixed(3));
      });
    };
    const schedule = () => { if (!frame) frame = requestAnimationFrame(run); };

    run();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    return () => {
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      if (frame) cancelAnimationFrame(frame);
    };
  }, [ref]);
}
