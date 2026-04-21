import { useRef } from "react";
import { motion, useScroll, useTransform } from "motion/react";
import autopilotImg from "../../imports/Model-S-New-Interior-Desktop-NA.jpg";
import interiorImg from "../../imports/화면_캡처_2026-04-14_190523.jpg";

const images = [
  { src: "https://images.unsplash.com/photo-1696276938540-bd56e6baf8a3?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxUZXNsYSUyMHNlZGFuJTIwZGFyayUyMG1vb2R5JTIwY2luZW1hdGljfGVufDF8fHx8MTc3NjE1Njc2Mnww&ixlib=rb-4.1.0&q=80&w=1080", label: "Model S" },
  { src: interiorImg, label: "Interior" },
  { src: "https://images.unsplash.com/photo-1768310465625-5824a01fff4c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxUZXNsYSUyMHN1cGVyY2hhcmdlciUyMHN0YXRpb24lMjBtb2Rlcm58ZW58MXx8fHwxNzc2MTU2NzYxfDA&ixlib=rb-4.1.0&q=80&w=1080", label: "Supercharging" },
  { src: autopilotImg, label: "Autopilot" },
  { src: "https://images.unsplash.com/photo-1602388081464-c8b4948bb4dd?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxUZXNsYSUyMGVsZWN0cmljJTIwU1VWJTIwbmlnaHQlMjB1cmJhbnxlbnwxfHx8fDE3NzYxNTY3NjJ8MA&ixlib=rb-4.1.0&q=80&w=1080", label: "Model X" },
];

export function HorizontalGallery() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"],
  });

  const x = useTransform(scrollYProgress, [0, 1], ["0%", "-60%"]);

  return (
    <section ref={containerRef} className="relative h-[300vh] bg-black">
      <div className="sticky top-0 h-screen flex items-center overflow-hidden">
        <motion.div className="flex gap-6 pl-[10vw]" style={{ x }}>
          {images.map((img, i) => (
            <motion.div
              key={img.label}
              className="relative flex-shrink-0 w-[60vw] md:w-[40vw] aspect-[16/10] rounded-2xl overflow-hidden group cursor-pointer"
              whileHover={{ scale: 0.97 }}
              transition={{ duration: 0.4 }}
            >
              <img src={img.src} alt={img.label} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
              <div className="absolute inset-0 bg-black/30 group-hover:bg-black/10 transition-colors duration-500" />
              <div className="absolute bottom-6 left-6">
                <p className="text-white" style={{ fontSize: '1.5rem', fontWeight: 700 }}>{img.label}</p>
              </div>
              {/* Index number */}
              <div className="absolute top-6 right-6 text-white/20" style={{ fontSize: '5rem', fontWeight: 800, lineHeight: 1 }}>
                {String(i + 1).padStart(2, "0")}
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}