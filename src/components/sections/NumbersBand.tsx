export function NumbersBand() {
  return (
    <section
      style={{
        background: "transparent",
      }}
    >
      <div className="marquee-row" style={{ borderTop: "none", borderBottom: "none", border: "none" }}>
        <div
          className="marquee"
          style={{
            fontFamily: "var(--f-sans)",
            fontSize: "clamp(48px, 8vw, 132px)",
            fontWeight: 600,
            letterSpacing: "-.04em",
            lineHeight: 1,
          }}
        >
          {Array.from({ length: 2 }).map((_, k) => (
            <div key={k} className="flex items-center gap-16">
              <span>PROJEKTIRANJE</span>
              <span className="star">✦</span>
              <span style={{ color: "var(--accent)" }}>GRADNJA</span>
              <span className="star">✦</span>
              <span>NADZOR</span>
              <span className="star">✦</span>
              <span className="serif" style={{ fontStyle: "italic", fontWeight: 400 }}>
                od 2007
              </span>
              <span className="star">✦</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
