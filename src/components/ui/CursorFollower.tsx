"use client";

import { useEffect, useState } from "react";
import { useMousePosition } from "@/hooks/useMousePosition";
import { useMediaQuery } from "@/hooks/useMediaQuery";

export function CursorFollower() {
  const { x, y } = useMousePosition();
  const isTouch = useMediaQuery("(pointer: coarse)");
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    const cursor = document.getElementById("cursor-follower");
    if (!cursor) return;

    let currentX = 0;
    let currentY = 0;
    let targetX = x;
    let targetY = y;

    const animate = () => {
      currentX += (targetX - currentX) * 0.15;
      currentY += (targetY - currentY) * 0.15;
      cursor.style.transform = `translate(${currentX - 10}px, ${currentY - 10}px)`;
      targetX = x;
      targetY = y;
      requestAnimationFrame(animate);
    };

    requestAnimationFrame(animate);
  }, [x, y]);

  useEffect(() => {
    const handleMouseOver = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      const cursor = document.getElementById("cursor-follower");
      if (!cursor) return;

      const isInteractive =
        target.closest("a, button, [role=button], input, select, textarea") ||
        target.dataset.cursor === "hover";

      cursor.classList.toggle("hovering", !!isInteractive);
    };

    document.addEventListener("mouseover", handleMouseOver);
    return () => document.removeEventListener("mouseover", handleMouseOver);
  }, []);

  if (!mounted || isTouch) return null;

  return <div id="cursor-follower" className="custom-cursor" aria-hidden="true" />;
}
