import { useEffect, useState } from "react";
import { motion } from "motion/react";
import cursorImg from "../../imports/33.jpg";

export function SmoothCursor() {
  const [pos, setPos] = useState({ x: 0, y: 0 });
  const [visible, setVisible] = useState(false);
  const [hovering, setHovering] = useState(false);

  useEffect(() => {
    const move = (e: MouseEvent) => {
      setPos({ x: e.clientX, y: e.clientY });
      setVisible(true);
    };
    const leave = () => setVisible(false);

    const checkHover = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      setHovering(!!target.closest("button, a, [data-cursor-hover]"));
    };

    window.addEventListener("mousemove", move);
    window.addEventListener("mousemove", checkHover);
    document.addEventListener("mouseleave", leave);
    return () => {
      window.removeEventListener("mousemove", move);
      window.removeEventListener("mousemove", checkHover);
      document.removeEventListener("mouseleave", leave);
    };
  }, []);

  // Hide on touch devices
  if (typeof window !== "undefined" && window.matchMedia("(pointer: coarse)").matches) return null;

  return (
    <>
      <motion.div
        className="fixed top-0 left-0 w-11 h-11 rounded-full overflow-hidden mix-blend-difference pointer-events-none z-[9999]"
        animate={{
          x: pos.x - 22,
          y: pos.y - 22,
          opacity: visible ? 1 : 0,
          scale: hovering ? 0.5 : 1,
        }}
        transition={{ type: "spring", stiffness: 500, damping: 28 }}
      >
        <img src={cursorImg} alt="" className="w-full h-full object-cover" />
      </motion.div>
      <motion.div
        className="fixed top-0 left-0 w-14 h-14 rounded-full border border-white mix-blend-difference pointer-events-none z-[9999]"
        animate={{
          x: pos.x - 28,
          y: pos.y - 28,
          opacity: visible ? 1 : 0,
          scale: hovering ? 2 : 1,
        }}
        transition={{ type: "spring", stiffness: 150, damping: 20 }}
      />
    </>
  );
}