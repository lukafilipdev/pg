"use client";

import { useState, useEffect, useRef } from "react";
import { useLjubljanaClock } from "@/hooks";
import { MagneticButton } from "@/components/ui";
import { HERO_WORDS } from "@/lib/constants";

export function Hero() {
  const [idx, setIdx] = useState(0);
  const clock = useLjubljanaClock();
  const markRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const id = setInterval(
      () => setIdx((i) => (i + 1) % HERO_WORDS.length),
      2400
    );
    return () => clearInterval(id);
  }, []);

  useEffect(() => {
    const onScroll = () => {
      const el = markRef.current;
      if (!el) return;
      const y = window.scrollY;
      if (y > window.innerHeight) return;
      el.style.transform = `translate(-50%, calc(-50% + ${y * 0.25}px))`;
      el.style.opacity = String(Math.max(0, 1 - y / 700));
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <section id="top" className="hero-shell">

      <div className="wrap-wide hero-corner">
        <div>
          <div>N 46.81834° · E 16.05608°</div>
          <div style={{ color: "var(--muted-2)", marginTop: 4 }}>
            Kuzma · Slovenija
          </div>
        </div>
        <div className="right">
          <div>
            OD 2007 / Letnik <span className="accent">XVIII</span>
          </div>
          <div style={{ color: "var(--muted-2)", marginTop: 4 }}>
            {clock} CET
          </div>
        </div>
      </div>

      <div
        className="wrap-wide"
        style={{
          flex: 1,
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          position: "relative",
          zIndex: 2,
          paddingTop: 24,
          paddingBottom: 24,
        }}
      >
        <div ref={markRef} className="hero-mark">
          07
        </div>

        <div style={{ position: "relative", zIndex: 1 }}>
          <div className="eyebrow" style={{ marginBottom: 24 }}>
            <span className="dot" />
            PROJEKTIRANJE · GRADNJA · NADZOR — OD LETA 2007
          </div>

          <h1 className="hero-title">
            <div className="hero-line-1">Že 18 let</div>
            <div className="hero-rotator" aria-live="polite">
              {HERO_WORDS.map((w, i) => {
                const state =
                  i === idx
                    ? "in"
                    : i === (idx - 1 + HERO_WORDS.length) % HERO_WORDS.length
                    ? "out"
                    : "";
                return (
                  <span key={i} className={`word ${state}`}>
                    {w}
                  </span>
                );
              })}
            </div>
            <div className="hero-line-3">
              <span style={{ color: "var(--muted)" }}>slovenski </span>
              <span className="serif" style={{ color: "var(--text)" }}>
                prostor.
              </span>
            </div>
          </h1>

          <div className="hero-bottom-row">
            <div>
              <p
                style={{
                  fontSize: "clamp(14px, 1.1vw, 18px)",
                  lineHeight: 1.55,
                  maxWidth: 480,
                  color: "var(--steel)",
                  margin: "0 0 28px 0",
                }}
              >
                Od prve vrisane črte do uporabnega dovoljenja — celovita praksa
                za{" "}
                <em className="serif" style={{ color: "var(--text)" }}>
                  projektiranje
                </em>
                ,{" "}
                <em className="serif" style={{ color: "var(--text)" }}>
                  gradnjo
                </em>{" "}
                in{" "}
                <em className="serif" style={{ color: "var(--text)" }}>
                  nadzor
                </em>
                . Osemnajst let. Več kot tristo projektov. En podpis.
              </p>
              <MagneticButton>
                <span>Začni projekt</span>
                <span className="arrow">↗</span>
              </MagneticButton>
            </div>
            <div
              className="h-meta mono"
              style={{
                fontSize: 11,
                letterSpacing: ".14em",
                color: "var(--muted)",
                textTransform: "uppercase",
                textAlign: "right",
                alignSelf: "end",
              }}
            >
              <div style={{ marginBottom: 6, color: "var(--muted-2)" }}>
                Aktivne divizije
              </div>
              <div
                style={{
                  display: "flex",
                  gap: 12,
                  justifyContent: "flex-end",
                  flexWrap: "wrap",
                  lineHeight: 1.7,
                }}
              >
                <span>01 — Projektiranje</span>
                <span>02 — Gradnja</span>
                <span>03 — Nadzor</span>
                <span style={{ color: "var(--accent)" }}>04 — Digital</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="wrap-wide hero-strip">
        <div>Pomik · {String(idx + 1).padStart(2, "0")} / 03</div>
        <div className="center">
          <div className="scroll-line" />
        </div>
        <div className="right">● Trenutno gradimo — Letnik 18</div>
      </div>
    </section>
  );
}
