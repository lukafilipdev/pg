"use client";

import { useCursor, CursorMode } from "@/hooks";

interface CursorProps {
  mode?: CursorMode;
}

export function Cursor({ mode = "magnetic" }: CursorProps) {
  useCursor(mode);

  return (
    <>
      <div id="cursor" className="cursor" />
      <div id="cursor-ring" className="cursor-ring" />
    </>
  );
}
