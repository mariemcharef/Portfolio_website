import { useEffect } from "react";
import { subscribeScroll } from "./scrollScheduler.js";

export default function useStackCover(ref) {
  useEffect(() => {
    const root = ref.current;
    if (!root) return undefined;

    const els = [...root.querySelectorAll(".card")];
    const run = () => {
      els.forEach((el, i) => {
        const next = els[i + 1];
        if (!next) { el.style.setProperty("--cover", "0"); return; }
        const a = el.getBoundingClientRect();
        const b = next.getBoundingClientRect();
        const cover = Math.min(1, Math.max(0, (a.bottom - b.top) / a.height));
        el.style.setProperty("--cover", cover.toFixed(3));
      });
    };
    run();
    const unsubscribe = subscribeScroll(run);
    return () => {
      unsubscribe();
    };
  }, [ref]);
}
