import { ReactNode } from "react";

interface SectionHeadProps {
  num: string;
  label: string;
  right?: string;
  children?: ReactNode;
}

export function SectionHead({ num, label, right, children }: SectionHeadProps) {
  return (
    <div className="r-secthead">
      <div className="flex gap-6 items-baseline flex-wrap">
        <span className="mono section-num">{num}</span>
        <span className="eyebrow">
          <span className="dot"></span>
          {label}
        </span>
      </div>
      <div
        className="r-right mono text-right uppercase"
        style={{
          fontSize: 11,
          letterSpacing: ".14em",
          color: "var(--muted-2)",
        }}
      >
        {right}
      </div>
      {children}
    </div>
  );
}
