"use client";

import { useRef, useState, useEffect } from "react";

interface CountUpProps {
  to: string;
  suf?: string;
}

export function CountUp({ to, suf = "" }: CountUpProps) {
  const ref = useRef<HTMLSpanElement>(null);
  const [val, setVal] = useState(0);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            const target = parseInt(String(to).replace(/[^0-9]/g, ""), 10);
            const start = performance.now();
            const dur = 1600;

            const tick = (now: number) => {
              const t = Math.min(1, (now - start) / dur);
              const eased = 1 - Math.pow(1 - t, 3);
              setVal(Math.round(target * eased));
              if (t < 1) requestAnimationFrame(tick);
            };

            requestAnimationFrame(tick);
            io.disconnect();
          }
        });
      },
      { threshold: 0.4 }
    );

    io.observe(el);
    return () => io.disconnect();
  }, [to]);

  const prefix = String(to).startsWith("€") ? "€" : "";

  return (
    <span ref={ref}>
      {prefix}
      {val.toLocaleString("sl-SI")}
      {suf}
    </span>
  );
}
