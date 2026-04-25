"use client";

import { useEffect, useRef, useState } from "react";

const GRID_SIZE = 64;
const PAN_SPEED = 0.4;

export default function Canvas() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [offset, setOffset] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    const onWheel = (e: WheelEvent) => {
      e.preventDefault();
      if (e.ctrlKey) return;
      setOffset((prev) => ({
        x: prev.x - e.deltaX * PAN_SPEED,
        y: prev.y - e.deltaY * PAN_SPEED,
      }));
    };

    el.addEventListener("wheel", onWheel, { passive: false });
    return () => el.removeEventListener("wheel", onWheel);
  }, []);

  const bgX = ((offset.x % GRID_SIZE) + GRID_SIZE) % GRID_SIZE;
  const bgY = ((offset.y % GRID_SIZE) + GRID_SIZE) % GRID_SIZE;

  return (
    <div
      ref={containerRef}
      className="w-screen h-screen overflow-hidden"
      style={{
        backgroundColor: "#f9fafb",
        backgroundImage: `radial-gradient(circle, rgba(155, 158, 161, 0.5) 2px, transparent 1.5px)`,
        backgroundSize: `${GRID_SIZE}px ${GRID_SIZE}px`,
        backgroundPosition: `${bgX}px ${bgY}px`,
      }}
    />
  );
}
