import { motion, useScroll, useSpring } from "motion/react";

/**
 * Sleek top-of-viewport reading/scroll progress bar driven by Framer Motion.
 */
export default function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 220,
    damping: 30,
    restDelta: 0.001,
  });

  return (
    <motion.div
      aria-hidden="true"
      className="fixed top-16 left-0 right-0 z-50 h-[2px] origin-left bg-accent"
      style={{ scaleX }}
    />
  );
}
