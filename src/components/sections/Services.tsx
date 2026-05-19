"use client";

import Image from "next/image";
import { useState } from "react";
import { useReveal } from "@/hooks";
import { SectionHead } from "@/components/ui";
import { SERVICES } from "@/lib/constants";

interface Service {
  n: string;
  sl: string;
  en: string;
  summary: string;
  list: string[];
  code: string;
  samples: string[];
  tag: string;
}

interface ServiceRowProps {
  s: Service;
  i: number;
  active: boolean;
  onHover: (i: number) => void;
}

function ServiceRow({ s, i, active, onHover }: ServiceRowProps) {
  const imageMap: Record<string, string> = {
    "PROJ.07.": "/assets/projektiranje.png",
    "GRAD.07.": "/assets/gradnja.png",
    "NADZ.07.": "/assets/nadzor.png",
  };

  return (
    <div
      onMouseEnter={() => onHover(i)}
      data-hover="1"
      className="r-svc transition-[background] duration-500"
      style={{
        background: active ? "rgba(238,91,20,.03)" : "transparent",
      }}
    >
      <div
        className="mono"
        style={{
          fontSize: 13,
          letterSpacing: ".12em",
          color: active ? "var(--accent)" : "var(--steel)",
        }}
      >
        {s.n} /
        <div style={{ marginTop: 8, color: "var(--muted)" }}>
          {s.code}
        </div>
      </div>

      <div>
        <h3
          className="m-0 mb-4 transition-colors duration-500"
          style={{
            fontFamily: "var(--f-sans)",
            fontSize: "clamp(36px, 5.5vw, 84px)",
            fontWeight: 600,
            letterSpacing: "-.035em",
            lineHeight: 0.95,
            color: active ? "var(--accent)" : "var(--text)",
          }}
        >
          {s.sl}
        </h3>

        <div
          className="mono uppercase"
          style={{
            fontSize: 12,
            letterSpacing: ".12em",
            color: "var(--steel)",
          }}
        >
          {s.en}
        </div>
      </div>

      <div>
        <p
          className="m-0"
          style={{
            fontSize: 16,
            lineHeight: 1.55,
            color: "var(--text)",
          }}
        >
          {s.summary}
        </p>

        <div className="flex flex-col gap-2 mt-6">
          {s.list.map((l, idx) => (
            <div
              key={idx}
              className="mono uppercase flex gap-3"
              style={{
                fontSize: 12,
                letterSpacing: ".06em",
                color: "var(--steel)",
              }}
            >
              <span style={{ color: "var(--muted)" }}>
                {String(idx + 1).padStart(2, "0")}
              </span>

              <span>{l}</span>
            </div>
          ))}
        </div>
      </div>

      <div
        className="svc-image relative overflow-hidden transition-transform duration-[600ms]"
        style={{
          height: 240,
          transform: active ? "scale(1.02)" : "scale(1)",
          transitionTimingFunction: "cubic-bezier(.2,.8,.2,1)",
        }}
      >
        <Image
          src={imageMap[s.code]}
          alt={s.sl}
          fill
          className="object-cover"
        />

        <div
          className="mono absolute -bottom-7 right-0 uppercase"
          style={{
            fontSize: 12,
            letterSpacing: ".12em",
            color: "var(--muted)",
          }}
        >
          {s.samples.length} tipologij →
        </div>
      </div>
    </div>
  );
}

export function Services() {
  const [active, setActive] = useState(0);
  const ref = useReveal();

  return (
    <section
      id="storitve"
      ref={ref as React.RefObject<HTMLElement>}
      className="reveal pad-md"
    >
      <div className="wrap">
        <SectionHead
          num="§ 002"
          label="TRIPTIH"
          right="Projektiranje · Gradnja · Nadzor"
        />

        <h2 className="h1 m-0 mb-24" style={{ maxWidth: "12ch" }}>
          Tri discipline.
          <br />

          <span className="serif" style={{ color: "var(--accent)" }}>
            En podpis.
          </span>
        </h2>

        <div onMouseLeave={() => setActive(-1)}>
          {SERVICES.map((s, i) => (
            <ServiceRow
              key={s.n}
              s={s}
              i={i}
              active={active === i}
              onHover={setActive}
            />
          ))}

          <div style={{ borderTop: "1px solid var(--line-2)" }} />
        </div>
      </div>
    </section>
  );
}