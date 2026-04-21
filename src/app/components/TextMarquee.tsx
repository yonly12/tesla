import { motion, useScroll, useTransform } from "motion/react";
import { useRef } from "react";

export function TextMarquee() {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });

  const x1 = useTransform(scrollYProgress, [0, 1], ["0%", "-30%"]);
  const x2 = useTransform(scrollYProgress, [0, 1], ["-20%", "10%"]);

  return (
    <section ref={ref} className="relative bg-black py-24 overflow-hidden">
      <motion.div className="whitespace-nowrap flex gap-8" style={{ x: x1 }}>
        {[...Array(3)].map((_, i) => (
          <span
            key={`a-${i}`}
            className="text-transparent inline-block"
            style={{
              fontSize: "clamp(4rem, 12vw, 10rem)",
              fontWeight: 900,
              lineHeight: 1,
              WebkitTextStroke: "2px rgba(255,255,255,0.25)",
              letterSpacing: "-0.03em",
            }}
          >
            PERFORMANCE &bull; INNOVATION &bull; ELECTRIC &bull; FUTURE &bull;&nbsp;
          </span>
        ))}
      </motion.div>

      <motion.div
        className="whitespace-nowrap flex gap-8 mt-6"
        style={{ x: x2 }}
      >
        {[...Array(3)].map((_, i) => (
          <span
            key={`b-${i}`}
            className="inline-block text-white/90"
            style={{
              fontSize: "clamp(4rem, 12vw, 10rem)",
              fontWeight: 900,
              lineHeight: 1,
              letterSpacing: "-0.03em",
            }}
          >
            TESLA &bull; AUTOPILOT &bull; SUSTAINABLE &bull; ENERGY &bull;&nbsp;
          </span>
        ))}
      </motion.div>
    </section>
  );
}