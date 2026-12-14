import { motion, useMotionValue, useSpring, useReducedMotion } from 'motion/react';
import { useRef, type ReactNode } from 'react';
import { canHover } from '../lib/os';

type Props = {
  href: string;
  children: ReactNode;
  className?: string;
  variant?: 'primary' | 'ghost';
  download?: boolean;
  ariaLabel?: string;
};

/** Botón que se deja atraer un poco por el ratón y lleva un brillo que lo cruza. */
export function MagneticLink({ href, children, className = '', variant = 'primary', download, ariaLabel }: Props) {
  const ref = useRef<HTMLAnchorElement>(null);
  const reduced = useReducedMotion();
  const x = useSpring(useMotionValue(0), { stiffness: 220, damping: 16, mass: 0.4 });
  const y = useSpring(useMotionValue(0), { stiffness: 220, damping: 16, mass: 0.4 });

  const move = (e: React.PointerEvent) => {
    if (reduced || !canHover() || !ref.current) return;
    const r = ref.current.getBoundingClientRect();
    x.set((e.clientX - (r.left + r.width / 2)) * 0.22);
    y.set((e.clientY - (r.top + r.height / 2)) * 0.3);
  };
  const leave = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <motion.a
      ref={ref}
      href={href}
      aria-label={ariaLabel}
      download={download || undefined}
      className={`btn btn-${variant} ${className}`}
      style={{ x, y }}
      onPointerMove={move}
      onPointerLeave={leave}
      whileTap={{ scale: 0.96 }}
    >
      {variant === 'primary' && <span className="btn-shine" aria-hidden />}
      {children}
    </motion.a>
  );
}
