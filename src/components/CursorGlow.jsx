import { useEffect, useState } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";

export default function CursorGlow() {
  const [isVisible, setIsVisible] = useState(false);

  // Position of mouse
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  // Springs to smooth out movements
  const springX = useSpring(mouseX, { stiffness: 250, damping: 25 });
  const springY = useSpring(mouseY, { stiffness: 250, damping: 25 });
  
  const bgSpringX = useSpring(mouseX, { stiffness: 60, damping: 20 });
  const bgSpringY = useSpring(mouseY, { stiffness: 60, damping: 20 });

  useEffect(() => {
    const handleMouseMove = (e) => {
      // Offset positions to align with center of the cursor element
      mouseX.set(e.clientX);
      mouseY.set(e.clientY);
      if (!isVisible) setIsVisible(true);
    };

    const handleMouseLeave = () => {
      setIsVisible(false);
    };

    window.addEventListener("mousemove", handleMouseMove);
    document.addEventListener("mouseleave", handleMouseLeave);

    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
      document.removeEventListener("mouseleave", handleMouseLeave);
    };
  }, [mouseX, mouseY, isVisible]);

  if (!isVisible) return null;

  return (
    <>
      {/* Large Ambient Blur Backdrop Glow */}
      <motion.div
        style={{
          x: bgSpringX,
          y: bgSpringY,
          transform: "translate(-50%, -50%)",
        }}
        className="fixed top-0 left-0 w-[500px] h-[500px] rounded-full bg-[radial-gradient(circle,rgba(6,182,212,0.05)_0%,rgba(139,92,246,0.03)_40%,transparent_70%)] pointer-events-none z-[0] hidden lg:block mix-blend-screen"
      />

      {/* Custom Cursor Ring */}
      <motion.div
        style={{
          x: springX,
          y: springY,
          transform: "translate(-50%, -50%)",
        }}
        className="fixed top-0 left-0 w-8 h-8 rounded-full border border-accentPurple/40 pointer-events-none z-[99] hidden lg:block"
      />

      {/* Custom Cursor Dot */}
      <motion.div
        style={{
          x: springX,
          y: springY,
          transform: "translate(-50%, -50%)",
        }}
        className="fixed top-0 left-0 w-2 h-2 rounded-full bg-accentCyan pointer-events-none z-[99] hidden lg:block shadow-[0_0_10px_#06B6D4]"
      />
    </>
  );
}
