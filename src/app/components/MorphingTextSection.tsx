import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence, useScroll, useTransform } from "motion/react";

const words = ["PERFORMANCE", "INNOVATION", "FREEDOM", "FUTURE", "ELECTRIC"];

export function MorphingTextSection() {
  const [current, setCurrent] = useState(0);
  const [mouse, setMouse] = useState({ x: 0, y: 0 });
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });

  const lineWidth = useTransform(scrollYProgress, [0.2, 0.6], ["0%", "100%"]);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrent((prev) => (prev + 1) % words.length);
    }, 2500);
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    const handle = (e: MouseEvent) => {
      setMouse({
        x: (e.clientX / window.innerWidth - 0.5) * 2,
        y: (e.clientY / window.innerHeight - 0.5) * 2,
      });
    };
    window.addEventListener("mousemove", handle);
    return () => window.removeEventListener("mousemove", handle);
  }, []);

  return (
    <section
      ref={ref}
      className="relative bg-black h-screen flex items-center justify-center overflow-hidden"
    >
      {/* Radial gradient that follows mouse */}
      <div
        className="absolute inset-0 pointer-events-none transition-all duration-700"
        style={{
          background: `radial-gradient(circle 400px at ${50 + mouse.x * 20}% ${50 + mouse.y * 20}%, rgba(255,255,255,0.03), transparent)`,
        }}
      />

      {/* Animated horizontal line */}
      <motion.div
        className="absolute top-1/2 left-0 h-px bg-gradient-to-r from-transparent via-white/20 to-transparent"
        style={{ width: lineWidth }}
      />

      <div className="relative text-center px-6">
        <p
          className="text-white/20 tracking-[0.5em] mb-8"
          style={{ fontSize: "0.65rem" }}
        >
          WHAT DRIVES US
        </p>

        <div className="relative h-[clamp(4rem,12vw,10rem)] flex items-center justify-center overflow-hidden">
          <AnimatePresence mode="wait">
            <motion.h2
              key={current}
              className="text-white absolute"
              style={{
                fontSize: "clamp(3rem, 10vw, 8rem)",
                fontWeight: 900,
                lineHeight: 1,
                letterSpacing: "-0.04em",
              }}
              initial={{ y: 80, opacity: 0, rotateX: -40 }}
              animate={{ y: 0, opacity: 1, rotateX: 0 }}
              exit={{ y: -80, opacity: 0, rotateX: 40 }}
              transition={{ duration: 0.7, ease: [0.33, 1, 0.68, 1] }}
            >
              {words[current]}
            </motion.h2>
          </AnimatePresence>
        </div>

        <motion.p
          className="text-white/30 mt-8 max-w-md mx-auto"
          style={{
            fontSize: "1rem",
            lineHeight: 1.7,
            x: mouse.x * 10,
            y: mouse.y * 5,
          }}
        >
          Tesla is not just building cars. We're building the infrastructure for
          a sustainable future powered by renewable energy.
        </motion.p>

        {/* Interactive circles around text */}
        {[...Array(4)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute border border-white/5 rounded-full pointer-events-none"
            style={{
              width: 200 + i * 150,
              height: 200 + i * 150,
              left: "50%",
              top: "50%",
              x: "-50%",
              y: "-50%",
            }}
            animate={{
              rotate: 360,
              x: `calc(-50% + ${mouse.x * (5 + i * 8)}px)`,
              y: `calc(-50% + ${mouse.y * (5 + i * 8)}px)`,
            }}
            transition={{
              rotate: {
                duration: 20 + i * 10,
                repeat: Infinity,
                ease: "linear",
              },
              x: { type: "tween", duration: 0.5 },
              y: { type: "tween", duration: 0.5 },
            }}
          />
        ))}
      </div>
    </section>
  );
}
