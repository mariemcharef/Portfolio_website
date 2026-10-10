import { useReveal } from "./useReveal.js";

export function Reveal({ children, className = "", delay = 0 }) {
  const { ref, active } = useReveal();
  return (
    <div ref={ref} className={`edu-reveal ${active ? "is-visible" : ""} ${className}`} style={{ "--reveal-delay": `${delay}ms` }}>
      {children}
    </div>
  );
}
