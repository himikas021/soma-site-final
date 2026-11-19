"use client";
import { motion } from "framer-motion";

const orbs = [
  { c: "#FBFF8C", s: 520, x: "-8%", y: "-6%", d: 9, o: 0.45 },
  { c: "#62C9C8", s: 620, x: "62%", y: "4%", d: 11, o: 0.32 },
  { c: "#67C1E3", s: 560, x: "30%", y: "58%", d: 13, o: 0.3 },
  { c: "#407FEB", s: 420, x: "78%", y: "70%", d: 15, o: 0.14 },
];

export default function Orbs() {
  return (
    <div aria-hidden className="pointer-events-none fixed inset-0 -z-10 overflow-hidden bg-soma-mist">
      {orbs.map((b, i) => (
        <motion.div
          key={i}
          className="absolute rounded-full"
          style={{
            width: b.s, height: b.s, left: b.x, top: b.y,
            background: `radial-gradient(circle, ${b.c} 0%, transparent 70%)`,
            filter: "blur(70px)",
          }}
          animate={{ scale: [1, 1.18, 1], opacity: [b.o, b.o + 0.2, b.o] }}
          transition={{ duration: b.d, repeat: Infinity, ease: "easeInOut" }}
        />
      ))}
    </div>
  );
}
