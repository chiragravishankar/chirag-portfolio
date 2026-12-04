import { useEffect, useState } from "react";
import { useInView, prefersReducedMotion } from "../hooks";

/* Counts up the number inside values like "600K+", "$1.5M+", "8,000+" or "7x" once in view. */
export default function Stat({ value }) {
  const m = value.match(/^([^0-9]*)([0-9][0-9,]*(?:\.[0-9]+)?)(.*)$/);
  const [ref, inView] = useInView(0.3);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    if (!inView || !m) return;
    if (prefersReducedMotion()) {
      setProgress(1);
      return;
    }
    let start;
    let raf;
    const step = (ts) => {
      start ??= ts;
      const p = Math.min((ts - start) / 1200, 1);
      setProgress(1 - Math.pow(1 - p, 3));
      if (p < 1) raf = requestAnimationFrame(step);
    };
    raf = requestAnimationFrame(step);
    return () => cancelAnimationFrame(raf);
  }, [inView, !!m]);

  if (!m) return <span ref={ref}>{value}</span>;
  const [, prefix, num, suffix] = m;
  const target = parseFloat(num.replace(/,/g, ""));
  const decimals = num.includes(".") ? num.split(".")[1].length : 0;
  const current = target * progress;
  const shown = num.includes(",")
    ? Math.round(current).toLocaleString("en-US")
    : current.toFixed(decimals);

  return (
    <span ref={ref} aria-label={value}>
      {prefix}
      {progress === 1 ? num : shown}
      {suffix}
    </span>
  );
}
