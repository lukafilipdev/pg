"use client";

import { useState, useCallback } from "react";

export interface TweakValues {
  theme: "light" | "dark";
  accent: string;
  cursorMode: "magnetic" | "off";
  showGrid: boolean;
}

export const TWEAK_DEFAULTS: TweakValues = {
  theme: "light",
  accent: "#d94a0a",
  cursorMode: "magnetic",
  showGrid: true,
};

type SetTweak = <K extends keyof TweakValues>(
  key: K,
  value: TweakValues[K]
) => void;

export function useTweaks(
  defaults: TweakValues = TWEAK_DEFAULTS
): [TweakValues, SetTweak] {
  const [values, setValues] = useState<TweakValues>(defaults);

  const setTweak: SetTweak = useCallback((key, value) => {
    setValues((prev) => ({ ...prev, [key]: value }));
  }, []);

  return [values, setTweak];
}
