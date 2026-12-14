import type { ReactNode } from 'react';

/** Tarjeta con un foco de luz que sigue al ratón (solo CSS, sin re-render). */
export function Spotlight({ children, className = '' }: { children: ReactNode; className?: string }) {
  const move = (e: React.PointerEvent<HTMLDivElement>) => {
    const el = e.currentTarget;
    const r = el.getBoundingClientRect();
    el.style.setProperty('--mx', `${e.clientX - r.left}px`);
    el.style.setProperty('--my', `${e.clientY - r.top}px`);
  };
  return (
    <div className={`spot ${className}`} onPointerMove={move}>
      {children}
    </div>
  );
}
