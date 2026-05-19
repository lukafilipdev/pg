"use client";

import { useReveal } from "@/hooks";
import { SectionHead } from "@/components/ui";
import { PHASES } from "@/lib/constants";

export function Process() {
  const ref = useReveal();

  return (
    <section
      id="proces"
      ref={ref as React.RefObject<HTMLElement>}
      className="reveal pad-lg"
    >
      <div className="wrap">
        <SectionHead
          num="§ 005"
          label="METODA"
          right="Od ideje do uporabnega dovoljenja"
        />

        <div className="r-21 mb-24">
          <h2 className="h1 m-0">
            Šest faz.
            <br />
            <span className="serif" style={{ color: "var(--accent)" }}>
              Eno spisovno gradivo.
            </span>
          </h2>
          <p
            className="m-0 self-end"
            style={{
              fontSize: 17,
              lineHeight: 1.55,
              color: "var(--steel)",
              maxWidth: 540,
            }}
          >
            Eno digitalno spisovno gradivo nosimo od naročila do primopredaje.
            Vsaka revizija, podpis in odobritev materiala biva na enem mestu —
            preverljivo na zahtevo, s strani katerega koli deležnika.
          </p>
        </div>

        <div style={{ borderTop: "1px solid var(--line-2)" }}>
          {PHASES.map((p) => (
            <div
              key={p.n}
              className="reveal r-process transition-[background,padding-left] duration-[400ms]"
              data-hover="1"
              onMouseEnter={(e) => {
                e.currentTarget.style.paddingLeft = "16px";
                e.currentTarget.style.background = "rgba(238,91,20,.03)";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.paddingLeft = "0";
                e.currentTarget.style.background = "transparent";
              }}
            >
              <div
                className="mono p-num"
                style={{
                  fontSize: 14,
                  letterSpacing: ".14em",
                  color: "var(--accent)",
                }}
              >
                {p.n}
              </div>
              <h3
                className="p-title m-0"
                style={{
                  fontFamily: "var(--f-sans)",
                  fontSize: "clamp(20px, 2.4vw, 36px)",
                  fontWeight: 500,
                  letterSpacing: "-.025em",
                }}
              >
                {p.t}
              </h3>
              <p
                className="p-desc m-0"
                style={{
                  fontSize: 15,
                  lineHeight: 1.55,
                  color: "var(--steel)",
                  maxWidth: 540,
                }}
              >
                {p.desc}
              </p>
              <div
                className="mono p-week uppercase text-right"
                style={{
                  fontSize: 11,
                  letterSpacing: ".14em",
                  color: "var(--muted)",
                }}
              >
                Teden {p.w}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
