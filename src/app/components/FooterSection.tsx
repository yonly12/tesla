import { motion } from "motion/react";
import { RevealText } from "./RevealText";
import { MagneticButton } from "./MagneticButton";

export function FooterSection() {
  return (
    <section className="relative bg-black text-white py-32 px-6 overflow-hidden">
      {/* Large text CTA */}
      <div className="max-w-5xl mx-auto text-center mb-20">
        <RevealText
          as="h2"
          className="mb-8"
          delay={0}
        >
          <span style={{ fontSize: 'clamp(2.5rem, 6vw, 5rem)', fontWeight: 800, lineHeight: 1.1, letterSpacing: '-0.03em' }}>
            {"Ready to Experience the Future?"}
          </span>
        </RevealText>

        <motion.p
          className="text-white/40 max-w-md mx-auto mb-12"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1, delay: 0.5 }}
          style={{ fontSize: '1rem', lineHeight: 1.7 }}
        >
          Schedule a test drive today and feel the instant acceleration, whisper-quiet cabin, and cutting-edge technology.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.7 }}
          className="flex flex-wrap gap-4 justify-center"
        >
          <MagneticButton className="px-10 py-4 bg-white text-black rounded-full hover:bg-white/90 transition-colors cursor-pointer">
            <span style={{ fontSize: '0.85rem', fontWeight: 600, letterSpacing: '0.1em' }}>SCHEDULE TEST DRIVE</span>
          </MagneticButton>
          <MagneticButton className="px-10 py-4 border border-white/20 text-white rounded-full hover:border-white/40 transition-colors cursor-pointer">
            <span style={{ fontSize: '0.85rem', fontWeight: 600, letterSpacing: '0.1em' }}>ORDER NOW</span>
          </MagneticButton>
        </motion.div>
      </div>

      {/* Footer */}
      <div className="max-w-7xl mx-auto border-t border-white/10 pt-12">
        <div className="flex flex-col md:flex-row justify-between items-center gap-6">
          <p className="text-white/30" style={{ fontSize: '0.75rem', letterSpacing: '0.15em' }}>TESLA INC. 2026</p>
          <div className="flex gap-8">
            {["Privacy", "Legal", "Careers", "Contact"].map((link) => (
              <a key={link} href="#" className="text-white/30 hover:text-white/60 transition-colors" style={{ fontSize: '0.75rem', letterSpacing: '0.1em' }}>
                {link}
              </a>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
