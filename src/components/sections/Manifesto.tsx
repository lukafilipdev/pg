"use client";

import { useReveal } from "@/hooks";
import { SectionHead, RevealLines } from "@/components/ui";

const PRINCIPLES = [
  {
    k: "01",
    t: "Počasnost kot disciplina",
    b: "Premikamo se s premišljeno natančnostjo. Vsaka narisana, ulita in podpisana linija nosi 18-letno revizijsko sled.",
  },
  {
    k: "02",
    t: "Stavbe kot inštrumenti",
    b: "Snujemo strukture, ki si zaslužijo svoj odtis — akustično, termično, civilno.",
  },
  {
    k: "03",
    t: "En sam podpis",
    b: "Projektiranje, gradnja in nadzor pod isto streho. Brez izgub v prevodu med fazami.",
  },
];

export function Manifesto() {
  const ref = useReveal();

  return (
    <section
      ref={ref as React.RefObject<HTMLElement>}
      className="reveal pad-lg"
    >
      <div className="wrap">
        <SectionHead
          num="§ 001"
          label="MANIFEST"
          right="Disciplina, ne storitev"
        />

        <div className="r-21">
          <div
            className="mono uppercase"
            style={{
              fontSize: 11,
              letterSpacing: ".14em",
              color: "var(--muted)",
            }}
          >
            <div style={{ marginBottom: 12, color: "var(--accent)" }}>
              —— NAŠA TEZA
            </div>
            <div>
              Arhitektura je najpočasnejši medij na svetu. Obravnavamo jo kot
              živega.
            </div>
          </div>

          <RevealLines
            as="p"
            className="h1"
            lines={[
              `<span style="color: var(--muted-2)">Stavba je</span> pogodba`,
              `<span style="color: var(--muted-2)">med</span> zemljo, svetlobo`,
              `<span style="color: var(--muted-2)">in ljudmi, ki bodo</span>`,
              `<span class="serif" style="color: var(--accent); font-weight: 400">živeli z njenimi posledicami.</span>`,
            ]}
          />
        </div>

        <div className="r-3" style={{ marginTop: 96 }}>
          {PRINCIPLES.map((c) => (
            <div
              key={c.k}
              className="reveal"
              style={{ borderTop: "1px solid var(--line)", paddingTop: 20 }}
            >
              <div
                className="mono"
                style={{
                  color: "var(--accent)",
                  fontSize: 12,
                  letterSpacing: ".14em",
                  marginBottom: 16,
                }}
              >
                {c.k}
              </div>
              <h3
                className="m-0 mb-3"
                style={{
                  fontFamily: "var(--f-sans)",
                  fontSize: 22,
                  fontWeight: 500,
                  letterSpacing: "-.02em",
                }}
              >
                {c.t}
              </h3>
              <p
                className="m-0"
                style={{ color: "var(--muted)", lineHeight: 1.55, fontSize: 15 }}
              >
                {c.b}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
