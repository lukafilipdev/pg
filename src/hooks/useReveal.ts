"use client";

import { useRef, useEffect } from "react";

interface UseRevealOptions {
  threshold?: number;
  rootMargin?: string;
  once?: boolean;
  rebound?: boolean;
}

export function useReveal(opts: UseRevealOptions = {}) {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            el.classList.add("in");
            if (opts.once) {
              io.disconnect();
            }
          } else if (!opts.once && opts.rebound) {
            el.classList.remove("in");
          }
        });
      },
      {
        threshold: opts.threshold ?? 0.2,
        rootMargin: opts.rootMargin ?? "0px 0px -8% 0px",
      }
    );

    io.observe(el);
    return () => io.disconnect();
  }, [opts.once, opts.rebound, opts.rootMargin, opts.threshold]);

  return ref;
}
