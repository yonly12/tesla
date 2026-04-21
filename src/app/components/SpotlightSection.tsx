import { useState, useRef } from "react";
import { motion, useInView } from "motion/react";

const HEADLIGHT_IMG = "https://images.unsplash.com/photo-1699078511810-b5d3740a5d0c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxUZXNsYSUyMGhlYWRsaWdodCUyMGNsb3NlJTIwdXAlMjBMRUR8ZW58MXx8fHwxNzc2MTU3MzY4fDA&ixlib=rb-4.1.0&q=80&w=1080";

export function SpotlightSection() {
  const [mousePos, setMousePos] = useState({ x: 50, y: 50 });
  const containerRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(containerRef, { once: true, margin: "-100px" });

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const y = ((e.clientY - rect.top) / rect.height) * 100;
    setMousePos({ x, y });
  };

  return (
    <section className="relative bg-black py-32 px-6 overflow-hidden">
      <motion.div
        className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-white/10 to-transparent"
        initial={{ scaleX: 0 }}
        whileInView={{ scaleX: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 1.5 }}
      />

      <div className="max-w-7xl mx-auto">
        <motion.p
          className="text-center text-white/30 tracking-[0.3em] mb-4"
          style={{ fontSize: "0.7rem" }}
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          INTERACTIVE EXPERIENCE
        </motion.p>
        <motion.h2
          className="text-center text-white mb-6"
          style={{
            fontSize: "clamp(1.8rem, 4vw, 3rem)",
            fontWeight: 700,
            lineHeight: 1.2,
          }}
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.1 }}
        >
          Illuminate the Dark
        </motion.h2>
        <motion.p
          className="text-center text-white/40 max-w-md mx-auto mb-16"
          style={{ fontSize: "0.95rem", lineHeight: 1.7 }}
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          Move your mouse to reveal the details hidden in the shadows.
        </motion.p>

        {/* Spotlight container */}
        <div
          ref={containerRef}
          className="relative max-w-5xl mx-auto aspect-[16/9] rounded-3xl overflow-hidden cursor-none"
          onMouseMove={handleMouseMove}
        >
          {/* Dark overlay with spotlight cutout */}
          <div className="absolute inset-0 z-10" style={{
            background: `radial-gradient(circle 180px at ${mousePos.x}% ${mousePos.y}%, transparent 0%, rgba(0,0,0,0.92) 100%)`,
          }} />

          {/* Image underneath */}
          <img
            src={HEADLIGHT_IMG}
            alt="Tesla Detail"
            className="w-full h-full object-cover"
          />

          {/* Floating labels that appear near spotlight */}
          <SpotlightLabel x={20} y={40} mousePos={mousePos} label="Adaptive LED" desc="Matrix headlights" />
          <SpotlightLabel x={65} y={30} mousePos={mousePos} label="Aero Design" desc="0.208 drag coefficient" />
          <SpotlightLabel x={45} y={70} mousePos={mousePos} label="Flush Handles" desc="Auto-presenting" />

          {/* Mouse glow ring */}
          <div
            className="absolute w-[360px] h-[360px] rounded-full pointer-events-none z-20 border border-white/10"
            style={{
              left: `${mousePos.x}%`,
              top: `${mousePos.y}%`,
              transform: "translate(-50%, -50%)",
              background: "radial-gradient(circle, rgba(255,255,255,0.03) 0%, transparent 70%)",
            }}
          />
        </div>
      </div>
    </section>
  );
}

function SpotlightLabel({
  x,
  y,
  mousePos,
  label,
  desc,
}: {
  x: number;
  y: number;
  mousePos: { x: number; y: number };
  label: string;
  desc: string;
}) {
  const dist = Math.sqrt((mousePos.x - x) ** 2 + (mousePos.y - y) ** 2);
  const visible = dist < 25;

  return (
    <motion.div
      className="absolute z-20 pointer-events-none"
      style={{ left: `${x}%`, top: `${y}%` }}
      animate={{ opacity: visible ? 1 : 0, scale: visible ? 1 : 0.8 }}
      transition={{ duration: 0.3 }}
    >
      <div className="relative">
        <div className="w-2 h-2 rounded-full bg-white mb-2" />
        <div className="bg-white/10 backdrop-blur-md rounded-lg px-4 py-2 border border-white/20 whitespace-nowrap">
          <p className="text-white" style={{ fontSize: "0.8rem", fontWeight: 600 }}>{label}</p>
          <p className="text-white/50" style={{ fontSize: "0.7rem" }}>{desc}</p>
        </div>
      </div>
    </motion.div>
  );
}
