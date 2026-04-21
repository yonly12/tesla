import { useState, useRef } from "react";
import { motion, useInView } from "motion/react";
import { AnimatedCounter } from "./AnimatedCounter";

const WHEEL_IMG = "https://images.unsplash.com/photo-1652509229196-7e43d526e160?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxUZXNsYSUyMHdoZWVsJTIwY2xvc2UlMjB1cCUyMGRldGFpbHxlbnwxfHx8fDE3NzYxNTczNjZ8MA&ixlib=rb-4.1.0&q=80&w=1080";
const BATTERY_IMG = "https://images.unsplash.com/photo-1767990495521-95cceb571125?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxlbGVjdHJpYyUyMGNhciUyMGJhdHRlcnklMjB0ZWNobm9sb2d5fGVufDF8fHx8MTc3NjE1NzM2N3ww&ixlib=rb-4.1.0&q=80&w=1080";
const ROAD_IMG = "https://images.unsplash.com/photo-1710330540650-ee3c3f4769f6?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxuaWdodCUyMHJvYWQlMjBsb25nJTIwZXhwb3N1cmUlMjBsaWdodHN8ZW58MXx8fHwxNzc2MTU3MzY3fDA&ixlib=rb-4.1.0&q=80&w=1080";

const cards = [
  {
    title: "Performance",
    subtitle: "Track-Ready Power",
    desc: "Instant torque delivery through dual motor all-wheel drive, engineered for maximum grip in every condition.",
    image: WHEEL_IMG,
    stat: 1020,
    statUnit: "hp",
    gradient: "from-red-500/20 to-transparent",
  },
  {
    title: "Battery Tech",
    subtitle: "4680 Cell Architecture",
    desc: "Revolutionary structural battery pack delivers more range with fewer cells and faster charging speeds.",
    image: BATTERY_IMG,
    stat: 405,
    statUnit: "mi range",
    gradient: "from-blue-500/20 to-transparent",
  },
  {
    title: "Autopilot",
    subtitle: "Neural Network Vision",
    desc: "8 cameras, 12 ultrasonic sensors, and advanced neural processing for full self-driving capability.",
    image: ROAD_IMG,
    stat: 360,
    statUnit: "° vision",
    gradient: "from-purple-500/20 to-transparent",
  },
];

export function TiltCardsSection() {
  return (
    <section className="relative bg-[#050505] py-32 px-6 overflow-hidden">
      <div className="max-w-7xl mx-auto">
        <motion.p
          className="text-center text-white/30 tracking-[0.3em] mb-4"
          style={{ fontSize: "0.7rem" }}
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
        >
          ENGINEERING EXCELLENCE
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
          Built Different
        </motion.h2>
        <motion.p
          className="text-center text-white/40 max-w-lg mx-auto mb-20"
          style={{ fontSize: "0.95rem", lineHeight: 1.7 }}
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          Hover over each card to explore the technology that makes Tesla unlike anything else on the road.
        </motion.p>

        <div className="grid md:grid-cols-3 gap-8">
          {cards.map((card, i) => (
            <TiltCard key={card.title} card={card} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}

function TiltCard({ card, index }: { card: (typeof cards)[0]; index: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });
  const [tilt, setTilt] = useState({ x: 0, y: 0 });
  const [isHovered, setIsHovered] = useState(false);

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({ x: y * -20, y: x * 20 });
  };

  const handleMouseLeave = () => {
    setTilt({ x: 0, y: 0 });
    setIsHovered(false);
  };

  return (
    <motion.div
      ref={ref}
      className="group relative"
      initial={{ opacity: 0, y: 80 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{
        duration: 0.8,
        delay: index * 0.15,
        ease: [0.33, 1, 0.68, 1],
      }}
    >
      <motion.div
        className="relative rounded-3xl overflow-hidden border border-white/5 bg-white/[0.02] cursor-default"
        style={{
          transformStyle: "preserve-3d",
          perspective: "1000px",
        }}
        animate={{
          rotateX: tilt.x,
          rotateY: tilt.y,
        }}
        transition={{ type: "spring", stiffness: 200, damping: 20 }}
        onMouseMove={handleMouseMove}
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={handleMouseLeave}
      >
        {/* Glare effect */}
        <motion.div
          className="absolute inset-0 z-20 pointer-events-none"
          animate={{
            opacity: isHovered ? 0.15 : 0,
            background: `radial-gradient(circle at ${50 + tilt.y * 2}% ${50 + tilt.x * 2}%, rgba(255,255,255,0.4), transparent 60%)`,
          }}
          transition={{ duration: 0.2 }}
        />

        {/* Image */}
        <div className="relative aspect-[4/3] overflow-hidden">
          <motion.img
            src={card.image}
            alt={card.title}
            className="w-full h-full object-cover"
            animate={{ scale: isHovered ? 1.1 : 1 }}
            transition={{ duration: 0.6 }}
          />
          <div
            className={`absolute inset-0 bg-gradient-to-t ${card.gradient}`}
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#050505] via-[#050505]/30 to-transparent" />

          {/* Stat overlay */}
          <motion.div
            className="absolute top-6 right-6"
            animate={{ y: isHovered ? 0 : 10, opacity: isHovered ? 1 : 0.5 }}
            transition={{ duration: 0.4 }}
          >
            <div className="text-right">
              <span
                className="text-white"
                style={{ fontSize: "2.5rem", fontWeight: 800, lineHeight: 1 }}
              >
                <AnimatedCounter target={card.stat} />
              </span>
              <p
                className="text-white/50"
                style={{ fontSize: "0.7rem", letterSpacing: "0.1em" }}
              >
                {card.statUnit.toUpperCase()}
              </p>
            </div>
          </motion.div>
        </div>

        {/* Content */}
        <div className="p-6 relative z-10">
          <motion.div
            animate={{ x: isHovered ? 8 : 0 }}
            transition={{ duration: 0.3 }}
          >
            <p
              className="text-white/30 mb-1"
              style={{ fontSize: "0.65rem", letterSpacing: "0.2em" }}
            >
              {card.subtitle.toUpperCase()}
            </p>
            <h3
              className="text-white mb-3"
              style={{ fontSize: "1.3rem", fontWeight: 700 }}
            >
              {card.title}
            </h3>
            <p
              className="text-white/40"
              style={{ fontSize: "0.85rem", lineHeight: 1.7 }}
            >
              {card.desc}
            </p>
          </motion.div>

          {/* Animated underline */}
          <motion.div
            className="mt-6 h-px bg-gradient-to-r from-white/30 to-transparent"
            animate={{ scaleX: isHovered ? 1 : 0 }}
            style={{ transformOrigin: "left" }}
            transition={{ duration: 0.5 }}
          />
        </div>
      </motion.div>
    </motion.div>
  );
}
