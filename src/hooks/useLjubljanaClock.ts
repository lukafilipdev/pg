"use client";

import { useState, useEffect } from "react";

function formatTime(): string {
  try {
    const d = new Date();
    const f = new Intl.DateTimeFormat("en-GB", {
      timeZone: "Europe/Ljubljana",
      hour: "2-digit",
      minute: "2-digit",
      second: "2-digit",
      hour12: false,
    });
    return f.format(d);
  } catch {
    return new Date().toLocaleTimeString();
  }
}

export function useLjubljanaClock(): string {
  const [time, setTime] = useState(() => formatTime());

  useEffect(() => {
    const id = setInterval(() => setTime(formatTime()), 1000);
    return () => clearInterval(id);
  }, []);

  return time;
}
