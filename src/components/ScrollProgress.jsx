import { motion, useScroll, useSpring } from "framer-motion";

export default function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  
  // Use springs to smooth out the progress bar updates
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  });

  return (
    <motion.div
      style={{ scaleX }}
      className="fixed top-0 left-0 right-0 h-[4px] bg-gradient-to-r from-accentPurple to-accentCyan origin-left z-[100] shadow-[0_0_12px_rgba(139,92,246,0.6)]"
    />
  );
}
