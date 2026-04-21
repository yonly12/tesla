import { useState, useEffect, useRef } from "react";
import { motion, useScroll, useTransform, useMotionValueEvent, AnimatePresence } from "motion/react";
import { MagneticButton } from "./MagneticButton";
import { ChevronDown } from "lucide-react";
import heroImg from "../../imports/Homepage-Promotional-Carousel-Model-3-Desktop-US.jfif";
import heroImg2 from "../../imports/Model-S-New-Hero-Desktop-NA-1.jpg";
import heroImg3 from "../../imports/Model-S-New-Charge-Desktop-NA-2.jpg";
import heroImg4 from "../../imports/Model-S-All-Electric-Performance-Desktop-NA-TW-KR-3.jpg";
import heroImg5 from "../../imports/Model-S-New-Go-Anywhere-Desktop-NA-2.jpg";

const slides = [
  { src: heroImg, label: "Model 3" },
  { src: heroImg2, label: "Go Anywhere" },
  { src: heroImg3, label: "Charge" },
  { src: heroImg4, label: "Performance" },
  { src: heroImg5, label: "Adventure" },
];

export function HeroSection() {
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  const [isHovered, setIsHovered] = useState(false);
  const [activeIndex, setActiveIndex] = useState(0);
  const sectionRef = useRef<HTMLDivElement>(null);

  const { scrollY } = useScroll();
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end start"],
  });

  const opacity = useTransform(scrollY, [0, 600], [1, 0]);
  const scale = useTransform(scrollY, [0, 600], [1, 1.15]);
  const textY = useTransform(scrollY, [0, 400], [0, -120]);

  // Change image based on scroll progress within the hero
  useMotionValueEvent(scrollYProgress, "change", (v) => {
    const idx = Math.min(Math.floor(v * slides.length), slides.length - 1);
    if (idx >= 0) setActiveIndex(idx);
  });

  useEffect(() => {
    const handleMouse = (e: MouseEvent) => {
      const x = (e.clientX / window.innerWidth - 0.5) * 2;
      const y = (e.clientY / window.innerHeight - 0.5) * 2;
      setMousePos({ x, y });
    };
    window.addEventListener("mousemove", handleMouse);
    return () => window.removeEventListener("mousemove", handleMouse);
  }, []);

  return (
    <section ref={sectionRef} className="relative h-[300vh] bg-black">
      <div className="sticky top-0 h-screen overflow-hidden">
        {/* Background images with crossfade */}
        <motion.div
          className="absolute inset-0"
          style={{
            scale,
            x: mousePos.x * -20,
            y: mousePos.y * -20,
          }}
          transition={{ type: "tween", duration: 0.3 }}
        >
          {slides.map((slide, i) => (
            <AnimatePresence key={slide.label}>
              {activeIndex === i && (
                <motion.img
                  src={slide.src}
                  alt={slide.label}
                  className="absolute inset-0 w-full h-full object-cover"
                  initial={{ opacity: 0, scale: 1.08 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 1.2, ease: [0.33, 1, 0.68, 1] }}
                />
              )}
            </AnimatePresence>
          ))}
        </motion.div>

        {/* Grain overlay */}
        <div
          className="absolute inset-0 opacity-[0.03] pointer-events-none"
          style={{
            backgroundImage:
              'url("data:image/svg+xml,%3Csvg viewBox=\'0 0 256 256\' xmlns=\'http://www.w3.org/2000/svg\'%3E%3Cfilter id=\'noise\'%3E%3CfeTurbulence type=\'fractalNoise\' baseFrequency=\'0.9\' numOctaves=\'4\' stitchTiles=\'stitch\'/%3E%3C/filter%3E%3Crect width=\'100%25\' height=\'100%25\' filter=\'url(%23noise)\'/%3E%3C/svg%3E")',
          }}
        />

        {/* Slide indicator dots */}
        <div className="absolute right-8 top-1/2 -translate-y-1/2 z-20 flex flex-col gap-3">
          {slides.map((slide, i) => (
            <button
              key={slide.label}
              className="group relative flex items-center justify-end gap-3 cursor-pointer"
              onClick={() => setActiveIndex(i)}
            >
              <span
                className="opacity-0 group-hover:opacity-100 transition-opacity text-white/60 whitespace-nowrap"
                style={{ fontSize: "0.65rem", letterSpacing: "0.1em" }}
              >
                {slide.label.toUpperCase()}
              </span>
              <motion.div
                className="rounded-full"
                animate={{
                  width: activeIndex === i ? 24 : 8,
                  height: 8,
                  backgroundColor:
                    activeIndex === i
                      ? "rgba(255,255,255,0.9)"
                      : "rgba(255,255,255,0.3)",
                }}
                transition={{ duration: 0.4, ease: [0.33, 1, 0.68, 1] }}
              />
            </button>
          ))}
        </div>

        {/* Progress bar */}
        <div className="absolute bottom-0 left-0 right-0 h-[2px] bg-white/5 z-20">
          <motion.div
            className="h-full bg-white/50"
            animate={{ width: `${((activeIndex + 1) / slides.length) * 100}%` }}
            transition={{ duration: 0.8, ease: [0.33, 1, 0.68, 1] }}
          />
        </div>

        {/* Content */}
        <motion.div
          className="relative z-10 flex flex-col items-center justify-center h-full text-white text-center px-4"
          style={{ y: textY }}
          onMouseEnter={() => setIsHovered(true)}
          onMouseLeave={() => setIsHovered(false)}
        >
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.3 }}
            className="tracking-[0.4em] text-white/60 mb-6"
            style={{ fontSize: "0.75rem" }}
          >
            THE FUTURE OF DRIVING
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 60 }}
            animate={{
              opacity: 1,
              y: 0,
              scale: isHovered ? 1.15 : 1,
              letterSpacing: isHovered ? "0.05em" : "-0.04em",
            }}
            transition={{
              duration: 0.8,
              delay: 0.5,
              ease: [0.33, 1, 0.68, 1],
            }}
            className="tracking-[-0.04em] mb-4"
            style={{
              fontSize: "clamp(3rem, 10vw, 8rem)",
              fontWeight: 800,
              lineHeight: 0.9,
            }}
          >
            <AnimatePresence mode="wait">
              <motion.span
                key={activeIndex}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -30 }}
                transition={{ duration: 0.5 }}
                className="inline-block"
              >
                {activeIndex === 0
                  ? "TESLA"
                  : slides[activeIndex].label.toUpperCase()}
              </motion.span>
            </AnimatePresence>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 40 }}
            animate={{
              opacity: 1,
              y: 0,
              scale: isHovered ? 1.05 : 1,
            }}
            transition={{ duration: 0.6, delay: 0.8 }}
            className="text-white/70 max-w-md mb-10"
            style={{ fontSize: "1.1rem", lineHeight: 1.6 }}
          >
            Experience the revolution of electric performance. Zero emissions.
            Maximum exhilaration.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: isHovered ? 1.08 : 1 }}
            transition={{ duration: 0.6, delay: 1.1 }}
          >
            <MagneticButton
              className="px-10 py-4 bg-white text-black rounded-full hover:bg-white/90 transition-colors cursor-pointer"
              style={
                {
                  fontSize: "0.9rem",
                  fontWeight: 600,
                  letterSpacing: "0.1em",
                } as any
              }
            >
              EXPLORE MODELS
            </MagneticButton>
          </motion.div>
        </motion.div>

        {/* Scroll indicator */}
        <motion.div
          className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-white/50 z-20"
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
        >
          <span style={{ fontSize: "0.65rem", letterSpacing: "0.2em" }}>
            SCROLL
          </span>
          <ChevronDown className="w-4 h-4" />
        </motion.div>
      </div>
    </section>
  );
}