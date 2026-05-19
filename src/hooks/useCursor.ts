"use client";

import { useEffect } from "react";

export type CursorMode = "magnetic" | "off";

export function useCursor(mode: CursorMode = "magnetic") {
  useEffect(() => {
    const dot = document.getElementById("cursor");
    const ring = document.getElementById("cursor-ring");
    if (!dot || !ring) return;

    if (mode === "off") {
      dot.style.display = "none";
      ring.style.display = "none";
      document.body.style.cursor = "auto";
      return () => {
        document.body.style.cursor = "none";
      };
    }

    dot.style.display = "block";
    ring.style.display = "block";

    let mx = window.innerWidth / 2;
    let my = window.innerHeight / 2;
    let rx = mx;
    let ry = my;
    let raf: number;

    const onMove = (e: MouseEvent) => {
      mx = e.clientX;
      my = e.clientY;
      dot.style.transform = `translate(${mx}px, ${my}px) translate(-50%,-50%)`;
    };

    const tick = () => {
      rx += (mx - rx) * 0.18;
      ry += (my - ry) * 0.18;
      ring.style.transform = `translate(${rx}px, ${ry}px) translate(-50%,-50%)`;
      raf = requestAnimationFrame(tick);
    };

    tick();
    window.addEventListener("mousemove", onMove);

    const onOver = (e: MouseEvent) => {
      const t = (e.target as HTMLElement).closest("a, button, [data-hover]");
      if (t) {
        dot.classList.add("hover");
        ring.classList.add("hover");
      }
    };

    const onOut = (e: MouseEvent) => {
      const t = (e.target as HTMLElement).closest("a, button, [data-hover]");
      if (t) {
        dot.classList.remove("hover");
        ring.classList.remove("hover");
      }
    };

    document.addEventListener("mouseover", onOver);
    document.addEventListener("mouseout", onOut);

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("mousemove", onMove);
      document.removeEventListener("mouseover", onOver);
      document.removeEventListener("mouseout", onOut);
    };
  }, [mode]);
}
