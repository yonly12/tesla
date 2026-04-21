import { useRef, useState } from "react";
import { motion, useScroll, useTransform, useInView } from "motion/react";
import { RevealText } from "./RevealText";
import { AnimatedCounter } from "./AnimatedCounter";
import { Zap, Shield, Cpu, Battery } from "lucide-react";
import featuresBg from "../../imports/Model-S-New-Charge-Desktop-NA-1.jpg";

const features = [
  { icon: Zap, title: "Ludicrous Mode", desc: "0-60 in under 2 seconds with instant torque delivery", stat: 1020, unit: "hp" },
  { icon: Shield, title: "5-Star Safety", desc: "Lowest probability of injury of any vehicle ever tested", stat: 5, unit: "stars" },
  { icon: Cpu, title: "Full Self-Driving", desc: "Navigate complex roads with AI-powered autonomy", stat: 8, unit: "cameras" },
  { icon: Battery, title: "Long Range", desc: "Go further than any other electric vehicle in its class", stat: 405, unit: "mi" },
];

const INTERIOR_IMG = "https://images.unsplash.com/photo-1553260234-9450a4ff098d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxUZXNsYSUyMGNhciUyMGludGVyaW9yJTIwbWluaW1hbGlzdCUyMHRvdWNoc2NyZWVufGVufDF8fHx8MTc3NjE1Njc2MXww&ixlib=rb-4.1.0&q=80&w=1080";

export function FeaturesSection() {
  const containerRef = useRef(null);
  const [mouse, setMouse] = useState({ x: 0, y: 0 });
  const [hoveredCard, setHoveredCard] = useState<number | null>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"],
  });

  const imgScale = useTransform(scrollYProgress, [0, 0.5], [0.85, 1]);
  const imgBorderRadius = useTransform(scrollYProgress, [0, 0.5], [60, 16]);

  const handleMouse = (e: React.MouseEvent) => {
    const rect = (e.currentTarget as HTMLElement).getBoundingClientRect();
    setMouse({
      x: (e.clientX - rect.left) / rect.width,
      y: (e.clientY - rect.top) / rect.height,
    });
  };

  return (
    <section ref={containerRef} className="relative text-white py-32 px-6 overflow-hidden">
      {/* Horizontal line animation */}
      <motion.div
        className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-white/20 to-transparent"
        initial={{ scaleX: 0 }}
        whileInView={{ scaleX: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 1.5, ease: "easeInOut" }}
      />

      <div className="max-w-7xl mx-auto" onMouseMove={handleMouse}>
        {/* Mouse-following ambient glow */}
        <div
          className="pointer-events-none absolute inset-0 z-0"
          style={{
            backgroundImage: `url(${featuresBg})`,
            backgroundSize: "cover",
            backgroundPosition: "center",
          }}
        />

        <RevealText as="h2" className="text-center mb-4" delay={0}>
          <span style={{ fontSize: 'clamp(2rem, 5vw, 4rem)', fontWeight: 700 }}>{"Beyond Electric"}</span>
        </RevealText>
        <motion.p
          className="text-center text-white/40 max-w-lg mx-auto mb-20"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.3 }}
          style={{ fontSize: '1rem', lineHeight: 1.7 }}
        >
          Every detail engineered for performance, safety, and an unparalleled driving experience.
        </motion.p>

        {/* Feature cards with magnetic repel effect */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-24">
          {features.map((f, i) => (
            <FeatureCard
              key={f.title}
              feature={f}
              index={i}
              globalMouse={mouse}
              isAnyHovered={hoveredCard !== null}
              isHovered={hoveredCard === i}
              onHover={() => setHoveredCard(i)}
              onLeave={() => setHoveredCard(null)}
            />
          ))}
        </div>

        {/* Large interior image with mouse-tracking spotlight + tilt */}
        <InteriorImage
          imgScale={imgScale}
          imgBorderRadius={imgBorderRadius}
          globalMouse={mouse}
        />
      </div>
    </section>
  );
}

function InteriorImage({
  imgScale,
  imgBorderRadius,
  globalMouse,
}: {
  imgScale: any;
  imgBorderRadius: any;
  globalMouse: { x: number; y: number };
}) {
  const [localMouse, setLocalMouse] = useState({ x: 0.5, y: 0.5 });
  const [isHovered, setIsHovered] = useState(false);

  const handleMove = (e: React.MouseEvent) => {
    const rect = e.currentTarget.getBoundingClientRect();
    setLocalMouse({
      x: (e.clientX - rect.left) / rect.width,
      y: (e.clientY - rect.top) / rect.height,
    });
  };

  return (
    <motion.div
      className="relative overflow-hidden mx-auto max-w-5xl cursor-none"
      style={{ scale: imgScale, borderRadius: imgBorderRadius }}
      onMouseMove={handleMove}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <motion.img
        src={INTERIOR_IMG}
        alt="Tesla Interior"
        className="w-full aspect-[16/9] object-cover"
        animate={{
          scale: isHovered ? 1.05 : 1,
          x: isHovered ? (localMouse.x - 0.5) * -20 : 0,
          y: isHovered ? (localMouse.y - 0.5) * -20 : 0,
        }}
        transition={{ type: "tween", duration: 0.4 }}
      />
      <div className="absolute inset-0 bg-gradient-to-t from-[#0a0a0a] via-transparent to-transparent opacity-60" />

      {/* Mouse-following light beam */}
      <motion.div
        className="absolute inset-0 pointer-events-none"
        animate={{ opacity: isHovered ? 1 : 0 }}
        transition={{ duration: 0.3 }}
        style={{
          background: `radial-gradient(circle 250px at ${localMouse.x * 100}% ${localMouse.y * 100}%, rgba(255,255,255,0.08), transparent 70%)`,
        }}
      />

      {/* Scan line following mouse Y */}
      <motion.div
        className="absolute left-0 right-0 h-px pointer-events-none"
        animate={{
          top: `${localMouse.y * 100}%`,
          opacity: isHovered ? 0.3 : 0,
        }}
        transition={{ type: "tween", duration: 0.15 }}
        style={{
          background: "linear-gradient(90deg, transparent, rgba(255,255,255,0.5), transparent)",
        }}
      />

      {/* Custom cursor dot inside image */}
      <motion.div
        className="absolute w-16 h-16 rounded-full border border-white/30 pointer-events-none z-20 flex items-center justify-center"
        animate={{
          left: `${localMouse.x * 100}%`,
          top: `${localMouse.y * 100}%`,
          x: "-50%",
          y: "-50%",
          opacity: isHovered ? 1 : 0,
          scale: isHovered ? 1 : 0.5,
        }}
        transition={{ type: "tween", duration: 0.15 }}
      >
        <span className="text-white/60" style={{ fontSize: "0.5rem", letterSpacing: "0.1em" }}>EXPLORE</span>
      </motion.div>

      <motion.div
        className="absolute bottom-8 left-8"
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8, delay: 0.3 }}
      >
        <p className="text-white/50 mb-1" style={{ fontSize: '0.7rem', letterSpacing: '0.2em' }}>INTERIOR</p>
        <p className="text-white" style={{ fontSize: '1.5rem', fontWeight: 600 }}>Minimalist Perfection</p>
      </motion.div>
    </motion.div>
  );
}

function FeatureCard({ feature, index, globalMouse, isAnyHovered, isHovered, onHover, onLeave }: {
  feature: typeof features[0];
  index: number;
  globalMouse: { x: number; y: number };
  isAnyHovered: boolean;
  isHovered: boolean;
  onHover: () => void;
  onLeave: () => void;
}) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-50px" });
  const [localMouse, setLocalMouse] = useState({ x: 0.5, y: 0.5 });
  const Icon = feature.icon;

  const handleMove = (e: React.MouseEvent) => {
    const rect = (e.currentTarget as HTMLElement).getBoundingClientRect();
    setLocalMouse({
      x: (e.clientX - rect.left) / rect.width,
      y: (e.clientY - rect.top) / rect.height,
    });
  };

  return (
    <motion.div
      ref={ref}
      className="group relative p-8 rounded-2xl border border-white/5 bg-white/[0.02] backdrop-blur-sm overflow-hidden cursor-default"
      initial={{ opacity: 0, y: 60 }}
      animate={isInView ? {
        opacity: 1,
        y: 0,
        scale: isAnyHovered ? (isHovered ? 1.04 : 0.97) : 1,
      } : {}}
      transition={{ duration: 0.5, delay: isInView ? 0 : index * 0.12, ease: [0.33, 1, 0.68, 1] }}
      whileHover={{ borderColor: "rgba(255,255,255,0.2)" }}
      onMouseMove={handleMove}
      onMouseEnter={onHover}
      onMouseLeave={onLeave}
      style={{ transformStyle: "preserve-3d" as any }}
    >
      {/* Dynamic border glow that follows mouse */}
      <motion.div
        className="absolute inset-0 rounded-2xl pointer-events-none"
        animate={{ opacity: isHovered ? 1 : 0 }}
        transition={{ duration: 0.3 }}
        style={{
          background: `radial-gradient(circle 200px at ${localMouse.x * 100}% ${localMouse.y * 100}%, rgba(255,255,255,0.06), transparent 60%)`,
        }}
      />

      {/* Animated corner accents on hover */}
      <motion.div
        className="absolute top-0 left-0 w-8 h-px bg-white/40 pointer-events-none"
        animate={{ scaleX: isHovered ? 1 : 0 }}
        style={{ transformOrigin: "left" }}
        transition={{ duration: 0.3 }}
      />
      <motion.div
        className="absolute top-0 left-0 w-px h-8 bg-white/40 pointer-events-none"
        animate={{ scaleY: isHovered ? 1 : 0 }}
        style={{ transformOrigin: "top" }}
        transition={{ duration: 0.3 }}
      />
      <motion.div
        className="absolute bottom-0 right-0 w-8 h-px bg-white/40 pointer-events-none"
        animate={{ scaleX: isHovered ? 1 : 0 }}
        style={{ transformOrigin: "right" }}
        transition={{ duration: 0.3, delay: 0.05 }}
      />
      <motion.div
        className="absolute bottom-0 right-0 w-px h-8 bg-white/40 pointer-events-none"
        animate={{ scaleY: isHovered ? 1 : 0 }}
        style={{ transformOrigin: "bottom" }}
        transition={{ duration: 0.3, delay: 0.05 }}
      />

      <div className="relative z-10">
        <motion.div
          className="w-12 h-12 rounded-xl bg-white/5 flex items-center justify-center mb-6 group-hover:bg-white/10 transition-colors"
          animate={{
            x: isHovered ? (localMouse.x - 0.5) * 12 : 0,
            y: isHovered ? (localMouse.y - 0.5) * 12 : 0,
            rotate: isHovered ? (localMouse.x - 0.5) * 10 : 0,
          }}
          transition={{ type: "spring", stiffness: 300, damping: 20 }}
        >
          <Icon className="w-5 h-5 text-white/70" />
        </motion.div>
        <div className="mb-3" style={{ fontSize: '2rem', fontWeight: 700, lineHeight: 1 }}>
          <AnimatedCounter target={feature.stat} suffix={` ${feature.unit}`} />
        </div>
        <h3 className="text-white mb-2" style={{ fontSize: '1.1rem', fontWeight: 600 }}>{feature.title}</h3>
        <p className="text-white/40" style={{ fontSize: '0.85rem', lineHeight: 1.6 }}>{feature.desc}</p>
      </div>
    </motion.div>
  );
}