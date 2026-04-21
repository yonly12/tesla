import { useState, useEffect, useRef } from "react";
import { motion, useScroll, useTransform, useInView } from "motion/react";

const CITY_IMG = "https://images.unsplash.com/photo-1747499967281-c0c5eec9933c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmdXR1cmlzdGljJTIwY2l0eSUyMHNreWxpbmUlMjBuaWdodHxlbnwxfHx8fDE3NzYxNTczNjh8MA&ixlib=rb-4.1.0&q=80&w=1080";

const stats = [
  { label: "Superchargers", value: "50,000+", desc: "Worldwide" },
  { label: "Vehicles Delivered", value: "6M+", desc: "And counting" },
  { label: "Countries", value: "40+", desc: "Global presence" },
  { label: "Carbon Saved", value: "20M+", desc: "Tons of CO₂" },
];

export function ParallaxDepthSection() {
  const [mouse, setMouse] = useState({ x: 0, y: 0 });
  const sectionRef = useRef(null);
  const isInView = useInView(sectionRef, { once: false, margin: "-200px" });
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });

  const bgY = useTransform(scrollYProgress, [0, 1], ["-10%", "10%"]);
  const textScale = useTransform(scrollYProgress, [0, 0.5], [0.9, 1]);

  useEffect(() => {
    if (!isInView) return;
    const handle = (e: MouseEvent) => {
      const x = (e.clientX / window.innerWidth - 0.5) * 2;
      const y = (e.clientY / window.innerHeight - 0.5) * 2;
      setMouse({ x, y });
    };
    window.addEventListener("mousemove", handle);
    return () => window.removeEventListener("mousemove", handle);
  }, [isInView]);

  return (
    <section
      ref={sectionRef}
      className="relative min-h-screen bg-black overflow-hidden flex items-center py-32"
    >
      {/* Background with depth parallax */}
      <motion.div
        className="absolute inset-0"
        style={{
          y: bgY,
          x: mouse.x * -30,
          scale: 1.15,
        }}
        transition={{ type: "tween", duration: 0.5 }}
      >
        <img
          src={CITY_IMG}
          alt="Future city"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-black/70" />
      </motion.div>

      {/* Floating particles */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        {[...Array(20)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-1 h-1 rounded-full bg-white/20"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
            }}
            animate={{
              y: [0, -60, 0],
              opacity: [0.1, 0.4, 0.1],
              x: mouse.x * (5 + i * 2),
            }}
            transition={{
              duration: 4 + Math.random() * 3,
              repeat: Infinity,
              delay: Math.random() * 3,
              ease: "easeInOut",
            }}
          />
        ))}
      </div>

      {/* Mid layer — large text */}
      <motion.div
        className="absolute inset-0 flex items-center justify-center pointer-events-none"
        style={{
          x: mouse.x * -15,
          y: mouse.y * -15,
          scale: textScale,
        }}
      >
        <h2
          className="text-white/[0.04]"
          style={{
            fontSize: "clamp(6rem, 20vw, 18rem)",
            fontWeight: 900,
            lineHeight: 1,
            letterSpacing: "-0.05em",
          }}
        >
          TESLA
        </h2>
      </motion.div>

      {/* Content layer */}
      <div className="relative z-10 max-w-6xl mx-auto px-6 w-full">
        <motion.div
          style={{ x: mouse.x * 10, y: mouse.y * 10 }}
          transition={{ type: "tween", duration: 0.3 }}
        >
          <motion.p
            className="text-white/30 tracking-[0.3em] mb-4"
            style={{ fontSize: "0.7rem" }}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            GLOBAL IMPACT
          </motion.p>
          <motion.h2
            className="text-white mb-16"
            style={{
              fontSize: "clamp(2rem, 5vw, 3.5rem)",
              fontWeight: 700,
              lineHeight: 1.2,
              maxWidth: "600px",
            }}
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.1 }}
          >
            Accelerating the World's Transition to Sustainable Energy
          </motion.h2>
        </motion.div>

        {/* Stats grid with stagger */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          {stats.map((stat, i) => (
            <motion.div
              key={stat.label}
              className="group cursor-default"
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{
                duration: 0.7,
                delay: 0.2 + i * 0.1,
                ease: [0.33, 1, 0.68, 1],
              }}
              whileHover={{ y: -6 }}
              style={{
                x: mouse.x * (3 + i * 2),
                y: mouse.y * (3 + i * 2),
              }}
            >
              <motion.div
                className="border border-white/10 rounded-2xl p-6 bg-white/[0.02] backdrop-blur-sm hover:border-white/20 transition-colors"
                whileHover={{
                  background: "rgba(255,255,255,0.05)",
                }}
              >
                <p
                  className="text-white/30 mb-2"
                  style={{
                    fontSize: "0.65rem",
                    letterSpacing: "0.15em",
                  }}
                >
                  {stat.label.toUpperCase()}
                </p>
                <p
                  className="text-white mb-1"
                  style={{ fontSize: "2rem", fontWeight: 800, lineHeight: 1 }}
                >
                  {stat.value}
                </p>
                <p className="text-white/30" style={{ fontSize: "0.75rem" }}>
                  {stat.desc}
                </p>
              </motion.div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
