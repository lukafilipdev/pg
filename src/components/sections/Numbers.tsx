"use client";

import { useReveal } from "@/hooks";
import { SectionHead, CountUp } from "@/components/ui";
import { STATS } from "@/lib/constants";

export function Numbers() {
  const ref = useReveal();

  return (
    <section
      ref={ref as React.RefObject<HTMLElement>}
      className="reveal pad-lg"
    >
      <div className="wrap">
        <SectionHead
          num="§ 004"
          label="OBSEG DELOVANJA"
          right="Revidirano · poslovno leto 2024"
        />

        <div
          className="r-4"
          style={{ borderTop: "1px solid var(--line-2)", paddingTop: 48 }}
        >
          {STATS.map((s, i) => (
            <div
              key={i}
              className={`reveal reveal-d${i + 1}`}
              style={{
                borderLeft: i === 0 ? "none" : "1px solid var(--line)",
                paddingLeft: i === 0 ? 0 : 32,
              }}
            >
              <div
                className="stat-num"
                style={{
                  fontSize: "clamp(56px, 7.5vw, 128px)",
                  fontWeight: 600,
                  letterSpacing: "-.04em",
                  lineHeight: 1,
                  fontFamily: "var(--f-sans)",
                }}
              >
                <CountUp to={s.v} suf={s.suf} />
              </div>
              <div
                style={{
                  marginTop: 20,
                  fontSize: 15,
                  color: "var(--steel)",
                  maxWidth: 220,
                  lineHeight: 1.4,
                }}
              >
                {s.l}
              </div>
              <div
                className="mono uppercase"
                style={{
                  marginTop: 10,
                  fontSize: 11,
                  letterSpacing: ".14em",
                  color: "var(--muted-2)",
                }}
              >
                {s.sub}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
