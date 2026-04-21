import { motion, useInView } from "motion/react";
import { useRef } from "react";

interface RevealTextProps {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  as?: "h1" | "h2" | "h3" | "p" | "span";
}

export function RevealText({ children, className = "", delay = 0, as: Tag = "h2" }: RevealTextProps) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });

  const text = typeof children === "string" ? children : "";
  const words = text.split(" ");

  return (
    <Tag ref={ref} className={`${className}`}>
      {typeof children === "string" ? (
        words.map((word, i) => (
          <span key={i} className="inline-block overflow-hidden mr-[0.3em]">
            <motion.span
              className="inline-block"
              initial={{ y: "100%", opacity: 0 }}
              animate={isInView ? { y: 0, opacity: 1 } : {}}
              transition={{
                duration: 0.6,
                delay: delay + i * 0.05,
                ease: [0.33, 1, 0.68, 1],
              }}
            >
              {word}
            </motion.span>
          </span>
        ))
      ) : (
        <motion.span
          className="inline-block"
          initial={{ y: "100%", opacity: 0 }}
          animate={isInView ? { y: 0, opacity: 1 } : {}}
          transition={{ duration: 0.6, delay, ease: [0.33, 1, 0.68, 1] }}
        >
          {children}
        </motion.span>
      )}
    </Tag>
  );
}