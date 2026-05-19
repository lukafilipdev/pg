"use client";

import { useState, FormEvent } from "react";
import { useReveal } from "@/hooks";
import { SectionHead } from "@/components/ui";

const SCOPES = ["Projektiranje", "Gradnja", "Nadzor", "PG Digital"];

export function Contact() {
  const [email, setEmail] = useState("");
  const [scope, setScope] = useState<string | null>(null);
  const [sent, setSent] = useState(false);
  const ref = useReveal();

  const submit = (e?: FormEvent) => {
    e?.preventDefault?.();
    if (!email || !scope) return;
    setSent(true);
    setTimeout(() => {
      setSent(false);
      setEmail("");
      setScope(null);
    }, 3000);
  };

  return (
    <section
      id="kontakt"
      ref={ref as React.RefObject<HTMLElement>}
      className="reveal pad-lg"
    >
      <div className="wrap">
        <SectionHead
          num="§ 007"
          label="ZAČNI SPIS"
          right="Odgovor v 48 urah · Pon–Pet"
        />

        <h2
          className="m-0 mb-20"
          style={{
            fontFamily: "var(--f-sans)",
            fontSize: "clamp(56px, 13vw, 232px)",
            fontWeight: 700,
            letterSpacing: "-.045em",
            lineHeight: 0.88,
          }}
        >
          Skupaj{" "}
          <span
            className="serif"
            style={{ color: "var(--accent)", fontWeight: 400 }}
          >
            postavimo
          </span>{" "}
          temelje.
        </h2>

        <form
          onSubmit={submit}
          className="r-12"
          style={{ borderTop: "1px solid var(--line-2)", paddingTop: 64 }}
        >
          <div>
            <div className="eyebrow mb-4">
              <span className="dot" />
              IZBERI PODROČJE
            </div>
            <div className="r-2 mb-12" style={{ gap: 12 }}>
              {SCOPES.map((s) => (
                <button
                  type="button"
                  key={s}
                  data-hover="1"
                  onClick={() => setScope(s)}
                  className="text-left transition-all duration-300 grid items-center"
                  style={{
                    padding: "18px 18px 16px",
                    border: "1px solid",
                    borderColor:
                      scope === s ? "var(--accent)" : "var(--line-2)",
                    background:
                      scope === s ? "rgba(238,91,20,.06)" : "transparent",
                    color: scope === s ? "var(--accent)" : "var(--text)",
                    fontFamily: "var(--f-mono)",
                    fontSize: 12,
                    letterSpacing: ".14em",
                    textTransform: "uppercase",
                    gridTemplateColumns: "1fr auto",
                    gap: 8,
                    minHeight: 60,
                  }}
                >
                  <span className="min-w-0 overflow-hidden text-ellipsis">
                    {s}
                  </span>
                  <span
                    aria-hidden="true"
                    className="inline-block flex-shrink-0 rounded-full"
                    style={{
                      width: 18,
                      height: 18,
                      border: "1px solid",
                      borderColor:
                        scope === s ? "var(--accent)" : "var(--line-2)",
                      background: scope === s ? "var(--accent)" : "transparent",
                    }}
                  />
                </button>
              ))}
            </div>

            <div className="eyebrow mb-4">
              <span className="dot" />
              STIK
            </div>
            <div
              className="flex items-stretch flex-wrap"
              style={{ border: "1px solid var(--line-2)" }}
            >
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="vaš@email.si"
                data-hover="1"
                className="outline-none min-w-0"
                style={{
                  flex: "1 1 220px",
                  background: "transparent",
                  border: 0,
                  color: "var(--text)",
                  fontFamily: "var(--f-sans)",
                  fontSize: 17,
                  padding: "18px 20px",
                }}
              />
              <button
                type="submit"
                data-hover="1"
                disabled={!email || !scope}
                className="transition-all duration-300 whitespace-nowrap"
                style={{
                  background:
                    !email || !scope ? "var(--line-2)" : "var(--accent)",
                  color: !email || !scope ? "var(--muted)" : "var(--ink)",
                  padding: "0 28px",
                  fontFamily: "var(--f-mono)",
                  fontSize: 12,
                  letterSpacing: ".14em",
                  textTransform: "uppercase",
                  fontWeight: 500,
                  minHeight: 56,
                }}
              >
                {sent ? "● Prejeto" : "Pošlji povpraševanje →"}
              </button>
            </div>
            <div
              className="mono uppercase mt-3"
              style={{
                fontSize: 11,
                letterSpacing: ".14em",
                color: "var(--muted-2)",
              }}
            >
              Prvi odgovor obravnavamo kot začetek spisa.{" "}
              {sent && (
                <span style={{ color: "var(--accent)" }}>· spis odprt</span>
              )}
            </div>
          </div>

          <div className="flex flex-col gap-7">
            <div>
              <div className="eyebrow mb-3">STUDIO</div>
              <div style={{ fontSize: 17, lineHeight: 1.55 }}>
                PG Inženiring d.o.o.
                <br />
                Industrijska cesta 14
                <br />
                1000 Ljubljana, Slovenija
              </div>
            </div>
            <div>
              <div className="eyebrow mb-3">DIREKTNO</div>
              <div style={{ fontSize: 17, lineHeight: 1.7 }}>
                <a
                  href="mailto:studio@pg-inzeniring.si"
                  data-hover="1"
                  style={{ borderBottom: "1px solid var(--line-2)" }}
                >
                  studio@pg-inzeniring.si
                </a>
                <br />
                <a
                  href="tel:+38614000000"
                  data-hover="1"
                  style={{ borderBottom: "1px solid var(--line-2)" }}
                >
                  +386 1 400 00 00
                </a>
              </div>
            </div>
            <div>
              <div className="eyebrow mb-3">URNIK</div>
              <div
                className="mono uppercase"
                style={{
                  fontSize: 12,
                  letterSpacing: ".14em",
                  color: "var(--muted)",
                  lineHeight: 1.7,
                }}
              >
                Pon–Pet · 08:00 — 17:00 CET
                <br />
                Obiski na gradbišču po dogovoru
              </div>
            </div>
          </div>
        </form>
      </div>
    </section>
  );
}
