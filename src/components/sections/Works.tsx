"use client";

import Image from "next/image";
import { useReveal } from "@/hooks";
import { SectionHead } from "@/components/ui";
import { WORKS } from "@/lib/constants";

interface Work {
  id: string;
  title: string;
  loc: string;
  year: string;
  type: string;
  scope: string;
  h: number;
  span: string;
  img: string;
}

function WorkCard({ w, i }: { w: Work; i: number }) {
  const ref = useReveal();

  return (
    <div
      ref={ref as React.RefObject<HTMLDivElement>}
      className={`reveal reveal-d${(i % 4) + 1} relative`}
      style={{ gridColumn: w.span }}
      data-hover="1"
    >
      <div
        className="relative overflow-hidden"
        style={{ height: w.h }}
      >
        <Image
          src={w.img}
          alt={w.title}
          fill
          className="object-cover transition-transform duration-700 hover:scale-105"
          sizes="(max-width: 768px) 100vw, 50vw"
        />
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            background: "linear-gradient(to top, rgba(0,0,0,0.5) 0%, transparent 50%)",
          }}
        />
        <div
          className="mono absolute top-4 left-4"
          style={{
            fontSize: 11,
            letterSpacing: ".14em",
            color: "rgba(255,255,255,0.8)",
          }}
        >
          {w.id}
        </div>
        <div
          className="mono absolute top-4 right-4"
          style={{
            fontSize: 11,
            letterSpacing: ".14em",
            color: "rgba(255,255,255,0.8)",
          }}
        >
          {w.year}
        </div>
        <div
          className="mono absolute bottom-4 left-4 uppercase"
          style={{
            fontSize: 11,
            letterSpacing: ".1em",
            color: "rgba(255,255,255,0.9)",
          }}
        >
          {w.type}
        </div>
      </div>
      <div className="flex justify-between items-baseline mt-3.5 gap-3">
        <h3
          className="m-0"
          style={{
            fontFamily: "var(--f-sans)",
            fontWeight: 500,
            fontSize: 22,
            letterSpacing: "-.015em",
          }}
        >
          {w.title}
        </h3>
        <span
          className="mono uppercase"
          style={{
            fontSize: 11,
            letterSpacing: ".14em",
            color: "var(--muted)",
          }}
        >
          {w.loc}
        </span>
      </div>
      <div
        className="mono uppercase mt-1.5"
        style={{
          fontSize: 11,
          letterSpacing: ".14em",
          color: "var(--muted-2)",
        }}
      >
        {w.scope}
      </div>
    </div>
  );
}

export function Works() {
  const ref = useReveal();

  return (
    <section
      id="delo"
      ref={ref as React.RefObject<HTMLElement>}
      className="reveal pad-md"
    >
      <div className="wrap">
        <SectionHead
          num="§ 003"
          label="IZBRANA DELA — PREKMURJE"
          right="Projekti iz regije · 6 izpostavljenih"
        />

        <div className="r-2 mb-24" style={{ gap: 24 }}>
          <h2 className="h1 m-0">
            Premišljen arhiv{" "}
            <span className="serif" style={{ color: "var(--accent)" }}>
              zgrajenega dela.
            </span>
          </h2>
          <div className="flex items-end justify-end">
            <a
              href="#"
              className="mono uppercase"
              data-hover="1"
              style={{
                fontSize: 11,
                letterSpacing: ".14em",
                borderBottom: "1px solid var(--line-2)",
                paddingBottom: 6,
              }}
            >
              Celoten arhiv →
            </a>
          </div>
        </div>

        <div className="r-works">
          {WORKS.map((w, i) => (
            <WorkCard key={w.id} w={w} i={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
