"use client";

import { useState, useEffect } from "react";
import { NAV_LINKS } from "@/lib/constants";

export function Nav() {
  const [menu, setMenu] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 50);

    window.addEventListener("scroll", onScroll, {
      passive: true,
    });

    onScroll();

    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      <nav
        className="fixed top-0 left-0 right-0 z-[100] px-12 py-[22px] flex items-center justify-between transition-all duration-300"
        style={{
          mixBlendMode: "normal",
          color: "var(--text)",
          backdropFilter: scrolled ? "blur(20px)" : "none",
          WebkitBackdropFilter: scrolled ? "blur(20px)" : "none",
          background: scrolled ? "rgba(242,237,227,.85)" : "transparent",
          borderBottom: scrolled
            ? "1px solid var(--line)"
            : "1px solid transparent",
        }}
      >
        {/* LEFT */}
        <a
          href="#top"
          className="brand flex items-center gap-3"
          data-hover="1"
        >
          <div
            style={{
              width: 44,
              height: 44,
              borderRadius: 8,
              background: "var(--accent)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              boxShadow: "0 2px 8px rgba(217,74,10,.35)",
            }}
          >
            <img
              src="/assets/logo.png"
              alt="PG Inženiring"
              className="h-8 w-auto object-contain"
              style={{ filter: "brightness(0) invert(1)" }}
            />
          </div>

          <div
            className="mono uppercase leading-none hidden sm:block"
            style={{
              fontSize: 13,
              fontWeight: 600,
              letterSpacing: ".14em",
              color: "var(--text)",
            }}
          >
            <div>PG INŽENIRING</div>
            <div
              style={{
                marginTop: 4,
                fontSize: 9,
                color: "var(--muted)",
                letterSpacing: ".16em",
                fontWeight: 500,
              }}
            >
              EST. 2007
            </div>
          </div>
        </a>

        {/* CENTER LINKS */}
        <div
          className="links hidden lg:flex gap-9 mono uppercase"
          style={{
            fontSize: 13,
            letterSpacing: ".12em",
            fontWeight: 500,
            color: "var(--text)",
          }}
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="hover:opacity-70 transition-opacity"
            >
              {link.label}
            </a>
          ))}
        </div>

        {/* RIGHT */}
        <div
          className="right flex items-center gap-6 mono uppercase"
          style={{
            fontSize: 13,
            letterSpacing: ".12em",
            fontWeight: 500,
            color: "var(--text)",
          }}
        >
          <a
            href="#kontakt"
            data-hover="1"
            className="inline-flex items-center gap-2"
          >
            <span
              className="inline-block rounded-full"
              style={{
                width: 6,
                height: 6,
                background: "var(--accent)",
              }}
            />

            Pišite nam
          </a>

          <button
            className="nav-burger lg:hidden flex flex-col items-end gap-1.5"
            data-hover="1"
            onClick={() => setMenu(true)}
            aria-label="Meni"
          >
            <span
              className="block"
              style={{
                width: 22,
                height: 1.5,
                background: "currentColor",
              }}
            />

            <span
              className="block"
              style={{
                width: 22,
                height: 1.5,
                background: "currentColor",
              }}
            />

            <span
              className="block"
              style={{
                width: 22,
                height: 1.5,
                background: "currentColor",
              }}
            />
          </button>
        </div>
      </nav>

      {/* MOBILE MENU */}
      {menu && (
        <div
          onClick={() => setMenu(false)}
          className="fixed inset-0 z-[999] flex flex-col justify-between"
          style={{
            background: "var(--bg)",
            padding: "32px 28px",
          }}
        >
          <div className="flex justify-between items-center">
            <div className="flex items-center gap-4">
              <img
                src="/assets/logo.png"
                alt="PG Inženiring"
                className="h-12 w-auto object-contain"
              />

              <div
                className="mono uppercase"
                style={{
                  fontSize: 13,
                  fontWeight: 600,
                  letterSpacing: ".16em",
                }}
              >
                PG INŽENIRING
              </div>
            </div>

            <button
              className="mono uppercase"
              data-hover="1"
              style={{
                fontSize: 12,
                letterSpacing: ".14em",
              }}
            >
              Zapri ×
            </button>
          </div>

          <div className="flex flex-col gap-4">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                data-hover="1"
                style={{
                  fontFamily: "var(--f-sans)",
                  fontSize: "clamp(32px, 8vw, 56px)",
                  fontWeight: 500,
                  letterSpacing: "-.025em",
                }}
              >
                {link.label}
              </a>
            ))}
          </div>

          <div
            className="mono uppercase"
            style={{
              fontSize: 11,
              letterSpacing: ".14em",
              color: "var(--muted)",
            }}
          >
            Ljubljana · Slovenija · EST 2007
          </div>
        </div>
      )}
    </>
  );
}