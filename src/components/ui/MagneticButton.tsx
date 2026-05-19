"use client";

import { useRef, ReactNode, MouseEvent } from "react";

interface MagneticButtonProps {
  children: ReactNode;
  href?: string;
  onClick?: () => void;
  className?: string;
  strength?: number;
}

export function MagneticButton({
  children,
  href = "#",
  onClick,
  className = "",
  strength = 0.35,
}: MagneticButtonProps) {
  const ref = useRef<HTMLButtonElement | HTMLAnchorElement>(null);

  const onMove = (e: MouseEvent) => {
    const el = ref.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    const x = e.clientX - (r.left + r.width / 2);
    const y = e.clientY - (r.top + r.height / 2);
    el.style.transform = `translate(${x * strength}px, ${y * strength}px)`;
  };

  const onLeave = () => {
    const el = ref.current;
    if (!el) return;
    el.style.transform = `translate(0,0)`;
  };

  const isLink = href && href !== "#";

  if (isLink) {
    return (
      <span
        className="inline-block"
        style={{ transition: "transform .5s cubic-bezier(.2,.8,.2,1)" }}
        onMouseMove={onMove}
        onMouseLeave={onLeave}
        data-hover="1"
      >
        <a
          ref={ref as React.RefObject<HTMLAnchorElement>}
          href={href}
          className={`mbtn ${className}`}
          style={{ transition: "transform .5s cubic-bezier(.2,.8,.2,1)" }}
        >
          {children}
        </a>
      </span>
    );
  }

  return (
    <span
      className="inline-block"
      style={{ transition: "transform .5s cubic-bezier(.2,.8,.2,1)" }}
      onMouseMove={onMove}
      onMouseLeave={onLeave}
      data-hover="1"
    >
      <button
        ref={ref as React.RefObject<HTMLButtonElement>}
        onClick={onClick}
        className={`mbtn ${className}`}
        style={{ transition: "transform .5s cubic-bezier(.2,.8,.2,1)" }}
      >
        {children}
      </button>
    </span>
  );
}
