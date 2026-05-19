"use client";

import { useState, useEffect } from "react";
import { useReveal } from "@/hooks";
import { SectionHead, MagneticButton } from "@/components/ui";
import { DIGITAL_CAPS } from "@/lib/constants";

export function Digital() {
  const ref = useReveal();
  const [cycle, setCycle] = useState(0);

  useEffect(() => {
    const id = setInterval(() => setCycle((c) => (c + 1) % 3), 2200);
    return () => clearInterval(id);
  }, []);

  return (
    <section
      id="digital"
      ref={ref as React.RefObject<HTMLElement>}
      className="reveal pad-lg relative overflow-hidden"
    >
      <div
        className="absolute -bottom-10 left-1/2 -translate-x-1/2 pointer-events-none whitespace-nowrap"
        style={{
          fontFamily: "var(--f-sans)",
          fontWeight: 800,
          fontSize: "clamp(140px, 26vw, 400px)",
          letterSpacing: "-.04em",
          color: "rgba(238,91,20,.12)",
          lineHeight: 1,
          paintOrder: "stroke fill",
          WebkitTextStroke: "1.5px rgba(238,91,20,.2)",
        }}
      >
        DIGITAL
      </div>

      <div className="wrap relative z-1">
        <SectionHead
          num="§ 006"
          label="NOVA DIVIZIJA — 2024"
          right="PG DIGITAL · /04"
        />

        <div className="r-12 mb-24 items-start">
          <h2
            className="display m-0"
            style={{
              fontSize: "clamp(56px, 11vw, 184px)",
              lineHeight: 0.88,
            }}
          >
            <span style={{ color: "var(--accent)" }}>PG</span>·
            <span
              className="serif"
              style={{ fontWeight: 400, letterSpacing: "-.02em" }}
            >
              digital
            </span>
          </h2>
          <div className="self-end">
            <div className="eyebrow mb-4">
              <span className="dot" />
              ČETRTA DISCIPLINA
            </div>
            <p
              className="m-0"
              style={{
                fontSize: 17,
                lineHeight: 1.55,
                color: "var(--steel)",
                maxWidth: 480,
              }}
            >
              Iste standarde, ki jih uporabljamo na gradbišču, smo prenesli na
              digitalno raven.
              <span className="serif" style={{ color: "var(--text)" }}>
                {" "}
                Spletne strani, blagovne znamke, vsebine in kanali
              </span>{" "}
              — vse iz istega studia, ki gradi vaše stavbe.
            </p>
          </div>
        </div>

        <div
          className="r-3"
          style={{ borderTop: "1px solid var(--line-2)", paddingTop: 48 }}
        >
          {DIGITAL_CAPS.map((c, i) => (
            <div
              key={c.n}
              className="reveal flex flex-col justify-between p-7 border transition-[background,border-color,transform] duration-[600ms,600ms,400ms]"
              data-hover="1"
              style={{
                background:
                  cycle === i ? "rgba(238,91,20,.04)" : "transparent",
                borderColor:
                  cycle === i ? "rgba(238,91,20,.4)" : "var(--line)",
                minHeight: 320,
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.transform = "translateY(-6px)";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = "translateY(0)";
              }}
            >
              <div>
                <div
                  className="mono mb-6"
                  style={{
                    fontSize: 12,
                    letterSpacing: ".14em",
                    color: "var(--accent)",
                  }}
                >
                  {c.n} / D
                </div>
                <h3
                  className="m-0 mb-3.5"
                  style={{
                    fontFamily: "var(--f-sans)",
                    fontSize: 24,
                    fontWeight: 500,
                    letterSpacing: "-.02em",
                  }}
                >
                  {c.t}
                </h3>
                <p
                  className="m-0"
                  style={{
                    fontSize: 14,
                    lineHeight: 1.55,
                    color: "var(--muted)",
                  }}
                >
                  {c.b}
                </p>
              </div>
              <div
                className="mono flex justify-between mt-8 uppercase"
                style={{
                  fontSize: 11,
                  letterSpacing: ".14em",
                  color: "var(--muted-2)",
                }}
              >
                <span>D{c.n}.SI</span>
                <span
                  style={{
                    color: cycle === i ? "var(--accent)" : "var(--muted-2)",
                  }}
                >
                  ● AKTIVNO
                </span>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-16 flex gap-6 items-center justify-between flex-wrap">
          <div
            className="mono uppercase"
            style={{
              fontSize: 12,
              letterSpacing: ".14em",
              color: "var(--muted)",
              maxWidth: 540,
            }}
          >
            Prvi studio v Sloveniji, kjer ljudje, ki vlivajo beton, pišejo tudi
            sporočila za javnost.
          </div>
          <MagneticButton>
            <span>Obišči PG·digital</span>
            <span className="arrow">↗</span>
          </MagneticButton>
        </div>
      </div>
    </section>
  );
}
