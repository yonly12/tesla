import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { RevealText } from "./RevealText";
import { MagneticButton } from "./MagneticButton";
import modelSImg from "../../imports/ss.jpg";
import model3Img from "../../imports/화면_캡처_2026-04-14_184920.jpg";
import modelYImg from "../../imports/33-1.jpg";
import cybertruckImg from "../../imports/사이버.jpg";

const models = [
  {
    name: "Model S",
    tagline: "Built for Speed",
    range: "405",
    speed: "1.99",
    topSpeed: "200",
    image: modelSImg,
    color: "#e82127",
  },
  {
    name: "Model 3",
    tagline: "Affordable Performance",
    range: "358",
    speed: "3.1",
    topSpeed: "162",
    image: model3Img,
    color: "#3b82f6",
  },
  {
    name: "Model Y",
    tagline: "Versatile Utility",
    range: "330",
    speed: "3.5",
    topSpeed: "155",
    image: modelYImg,
    color: "#10b981",
  },
  {
    name: "Cybertruck",
    tagline: "Radical Design",
    range: "340",
    speed: "2.6",
    topSpeed: "130",
    image: cybertruckImg,
    color: "#a855f7",
  },
];

export function ModelsSection() {
  const [active, setActive] = useState(0);
  const model = models[active];

  return (
    <section className="relative min-h-screen bg-black text-white py-24 px-6 overflow-hidden">
      {/* Background glow */}
      <AnimatePresence mode="wait">
        <motion.div
          key={active}
          className="absolute inset-0 opacity-20"
          initial={{ opacity: 0 }}
          animate={{ opacity: 0.15 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.8 }}
          style={{
            background: `radial-gradient(ellipse at 60% 50%, ${model.color}, transparent 70%)`,
          }}
        />
      </AnimatePresence>

      <div className="max-w-7xl mx-auto relative z-10">
        <RevealText as="h2" className="text-center text-white/40 tracking-[0.3em] mb-20" delay={0}>
          CHOOSE YOUR MODEL
        </RevealText>

        {/* Model tabs */}
        <div className="flex justify-center gap-2 mb-16 flex-wrap">
          {models.map((m, i) => (
            <MagneticButton
              key={m.name}
              onClick={() => setActive(i)}
              className={`px-6 py-3 rounded-full border transition-all duration-500 cursor-pointer ${
                active === i
                  ? "bg-white text-black border-white"
                  : "border-white/20 text-white/60 hover:border-white/40"
              }`}
            >
              <span style={{ fontSize: '0.8rem', fontWeight: 500, letterSpacing: '0.1em' }}>{m.name}</span>
            </MagneticButton>
          ))}
        </div>

        {/* Model display */}
        <AnimatePresence mode="wait">
          <motion.div
            key={active}
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -40 }}
            transition={{ duration: 0.6, ease: [0.33, 1, 0.68, 1] }}
            className="grid lg:grid-cols-2 gap-12 items-center"
          >
            {/* Image */}
            <motion.div
              className="relative aspect-[16/10] rounded-3xl overflow-hidden"
              whileHover={{ scale: 1.02 }}
              transition={{ duration: 0.4 }}
            >
              <img
                src={model.image}
                alt={model.name}
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
              <motion.div
                className="absolute bottom-6 left-6"
                initial={{ x: -30, opacity: 0 }}
                animate={{ x: 0, opacity: 1 }}
                transition={{ delay: 0.3, duration: 0.6 }}
              >
                <h3 className="text-white mb-1" style={{ fontSize: '2.5rem', fontWeight: 800, lineHeight: 1 }}>{model.name}</h3>
                <p className="text-white/60" style={{ fontSize: '1rem' }}>{model.tagline}</p>
              </motion.div>
            </motion.div>

            {/* Specs */}
            <div className="space-y-8">
              {[
                { label: "Range", value: model.range, unit: "mi", desc: "EPA estimated" },
                { label: "0-60 mph", value: model.speed, unit: "s", desc: "With rollout subtracted" },
                { label: "Top Speed", value: model.topSpeed, unit: "mph", desc: "Track mode enabled" },
              ].map((spec, i) => (
                <motion.div
                  key={spec.label}
                  className="group border-b border-white/10 pb-6 cursor-default"
                  initial={{ x: 60, opacity: 0 }}
                  animate={{ x: 0, opacity: 1 }}
                  transition={{ delay: 0.2 + i * 0.15, duration: 0.6, ease: [0.33, 1, 0.68, 1] }}
                  whileHover={{ x: 10 }}
                >
                  <div className="flex items-baseline justify-between">
                    <span className="text-white/40" style={{ fontSize: '0.75rem', letterSpacing: '0.15em' }}>{spec.label.toUpperCase()}</span>
                    <div className="flex items-baseline gap-1">
                      <span className="text-white" style={{ fontSize: '3rem', fontWeight: 700, lineHeight: 1 }}>{spec.value}</span>
                      <span className="text-white/50" style={{ fontSize: '1rem' }}>{spec.unit}</span>
                    </div>
                  </div>
                  <p className="text-white/30 mt-1" style={{ fontSize: '0.8rem' }}>{spec.desc}</p>
                </motion.div>
              ))}

              <MagneticButton className="mt-4 px-8 py-4 rounded-full text-black bg-white hover:bg-white/90 transition-colors cursor-pointer">
                <span style={{ fontSize: '0.85rem', fontWeight: 600, letterSpacing: '0.1em' }}>CONFIGURE NOW</span>
              </MagneticButton>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
}