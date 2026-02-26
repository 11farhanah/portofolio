import { useEffect, useState } from "react";

export default function Cursor() {
  const [position, setPosition] = useState({ x: 0, y: 0 });
  const [hover, setHover] = useState(false);


  return (
    <>
      {/* MAIN CURSOR */}
      <div
        className={`fixed pointer-events-none z-50 rounded-full transition-all duration-200
        ${hover ? "w-12 h-12 bg-cyan-400/40" : "w-6 h-6 bg-cyan-400/60"} blur-sm`}
        style={{
          left: position.x - (hover ? 24 : 12),
          top: position.y - (hover ? 24 : 12),
        }}
      />

      {/* TRAIL */}
      <div
        className="fixed pointer-events-none z-40 w-16 h-16 rounded-full bg-cyan-400/20 blur-2xl"
        style={{
          left: position.x - 32,
          top: position.y - 32,
        }}
      />
    </>
  );
}
