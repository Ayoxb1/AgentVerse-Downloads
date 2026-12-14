import { motion, useScroll, useSpring } from 'motion/react';

/** Fondo vivo (manchas de luz y rejilla) y barra de progreso de lectura. */
export function Background() {
  const { scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, { stiffness: 120, damping: 24, restDelta: 0.001 });
  return (
    <>
      <motion.div className="scroll-progress" style={{ scaleX: progress }} aria-hidden />
      <div className="bg" aria-hidden>
        <div className="blob b1" />
        <div className="blob b2" />
        <div className="blob b3" />
        <div className="grid" />
      </div>
    </>
  );
}
