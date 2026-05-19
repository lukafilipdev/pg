"use client";

import { useLjubljanaClock } from "@/hooks";
import { FOOTER_COLUMNS } from "@/lib/constants";

export function Footer() {
  const clock = useLjubljanaClock();

  return (
    <footer
      className="relative z-2"
      style={{ padding: "56px 0 32px", borderTop: "1px solid var(--line)" }}
    >
      <div className="wrap">
        <div className="r-footer" style={{ marginBottom: 80 }}>
          <div>
            <div className="flex items-center gap-3.5 mb-5">
              <span
                style={{
                  width: 44,
                  height: 44,
                  background: "var(--accent)",
                  maskImage: "url(/assets/pg-logo.png)",
                  WebkitMaskImage: "url(/assets/pg-logo.png)",
                  maskSize: "contain",
                  WebkitMaskSize: "contain",
                  maskRepeat: "no-repeat",
                  WebkitMaskRepeat: "no-repeat",
                  maskPosition: "center",
                  WebkitMaskPosition: "center",
                }}
              />
              <div>
                <div
                  className="mono uppercase"
                  style={{ fontSize: 12, letterSpacing: ".14em" }}
                >
                  PG INŽENIRING
                </div>
                <div
                  className="mono uppercase"
                  style={{
                    fontSize: 11,
                    letterSpacing: ".14em",
                    color: "var(--muted-2)",
                  }}
                >
                  Načrt · Izvedba · Podpis
                </div>
              </div>
            </div>
            <p
              className="m-0"
              style={{
                fontSize: 14,
                lineHeight: 1.55,
                color: "var(--muted)",
                maxWidth: 380,
              }}
            >
              Slovenska inženirska praksa za dolgi format gradnje —
              projektiranje, gradnja, nadzor in zdaj tudi digital. Iz Ljubljane
              od leta 2007.
            </p>
          </div>

          {FOOTER_COLUMNS.map((c) => (
            <div key={c.t}>
              <div className="eyebrow mb-4">{c.t}</div>
              <ul className="list-none p-0 m-0 flex flex-col gap-2.5">
                {c.l.map((x) => (
                  <li key={x}>
                    <a href="#" data-hover="1" style={{ fontSize: 14 }}>
                      {x}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div
          style={{
            fontFamily: "var(--f-sans)",
            fontWeight: 700,
            fontSize: "clamp(64px, 18vw, 320px)",
            letterSpacing: "-.045em",
            lineHeight: 0.8,
            margin: "32px 0",
            color: "var(--text)",
          }}
        >
          PG <span style={{ color: "var(--accent)" }}>·</span>{" "}
          <span className="serif" style={{ fontWeight: 400 }}>
            inženiring
          </span>
        </div>

        <div
          className="r-3"
          style={{ borderTop: "1px solid var(--line)", paddingTop: 24, gap: 16 }}
        >
          <div
            className="mono uppercase"
            style={{
              fontSize: 11,
              letterSpacing: ".14em",
              color: "var(--muted-2)",
            }}
          >
            © 2007 — 2026 · Vse pravice pridržane
          </div>
          <div
            className="mono uppercase text-center"
            style={{
              fontSize: 11,
              letterSpacing: ".14em",
              color: "var(--muted)",
            }}
          >
            Ljubljana · {clock} CET
          </div>
          <div
            className="mono uppercase text-right"
            style={{
              fontSize: 11,
              letterSpacing: ".14em",
              color: "var(--muted-2)",
            }}
          >
            v.18 · build /2026.q2
          </div>
        </div>
      </div>
    </footer>
  );
}
