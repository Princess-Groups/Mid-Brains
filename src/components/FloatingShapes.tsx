import { motion } from "framer-motion";

const shapes = [
  { left: "5%", top: "10%", size: 60, color: "hsl(var(--brand-aqua))", delay: 0 },
  { left: "85%", top: "15%", size: 80, color: "hsl(var(--brand-lime))", delay: 1 },
  { left: "10%", top: "70%", size: 45, color: "hsl(var(--brand-red))", delay: 2 },
  { left: "90%", top: "60%", size: 70, color: "hsl(var(--brand-yellow))", delay: 0.5 },
  { left: "50%", top: "30%", size: 35, color: "hsl(var(--brand-aqua))", delay: 1.5 },
  { left: "30%", top: "85%", size: 55, color: "hsl(var(--brand-lime))", delay: 2.5 },
  { left: "70%", top: "85%", size: 40, color: "hsl(var(--brand-red))", delay: 3 },
];

export const FloatingShapes = () => (
  <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
    {shapes.map((s, i) => (
      <motion.div
        key={i}
        className="absolute rounded-full opacity-40 blur-sm"
        style={{
          left: s.left,
          top: s.top,
          width: s.size,
          height: s.size,
          backgroundColor: s.color,
        }}
        animate={{ y: [0, -30, 0], x: [0, 15, 0], rotate: [0, 180, 360] }}
        transition={{ duration: 8 + i, repeat: Infinity, ease: "easeInOut", delay: s.delay }}
      />
    ))}
  </div>
);
