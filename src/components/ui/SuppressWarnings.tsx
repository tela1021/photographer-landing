"use client";

import { useEffect } from "react";

export function SuppressWarnings() {
  useEffect(() => {
    // Suppress THREE.Clock deprecation warning from drei internals
    const originalWarn = console.warn;
    console.warn = (...args) => {
      const msg = args[0]?.toString?.() ?? "";
      if (msg.includes("THREE.Clock") || msg.includes("deprecated")) return;
      originalWarn.apply(console, args);
    };
    return () => {
      console.warn = originalWarn;
    };
  }, []);

  return null;
}
