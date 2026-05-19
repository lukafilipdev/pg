"use client";

import { useRef, useEffect, ElementType } from "react";

interface RevealLinesProps {
  lines: string[];
  as?: ElementType;
  className?: string;
  delay?: number;
  threshold?: number;
}

export function RevealLines({
  lines,
  as: Tag = "h2",
  className = "",
  delay = 0,
  threshold = 0.3,
}: RevealLinesProps) {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            const charLines = el.querySelectorAll(".char-line");
            charLines.forEach((line, i) => {
              setTimeout(() => line.classList.add("in"), delay + i * 90);
            });
            io.disconnect();
          }
        });
      },
      { threshold }
    );

    io.observe(el);
    return () => io.disconnect();
  }, [delay, threshold]);

  return (
    <Tag ref={ref} className={className}>
      {lines.map((l, i) => (
        <span key={i} className="char-line">
          <span className="inner" dangerouslySetInnerHTML={{ __html: l }} />
        </span>
      ))}
    </Tag>
  );
}
