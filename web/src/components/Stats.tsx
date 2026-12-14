import { animate, useInView, useReducedMotion } from 'motion/react';
import { useEffect, useRef, useState } from 'react';
import { Reveal } from './Reveal';

function Count({ to, suffix = '' }: { to: number; suffix?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true });
  const reduced = useReducedMotion();
  const [n, setN] = useState(reduced ? to : 0);
  useEffect(() => {
    if (!inView || reduced) return;
    const c = animate(0, to, { duration: 1.4, ease: [0.22, 1, 0.36, 1], onUpdate: (v) => setN(Math.round(v)) });
    return () => c.stop();
  }, [inView, reduced, to]);
  return (
    <span ref={ref}>
      {n}
      {suffix}
    </span>
  );
}

const STATS = [
  { to: 10, suffix: '+', label: 'agentes y terminales listos para abrir' },
  { to: 0, suffix: '', label: 'cuentas que tienes que crear' },
  { to: 3, suffix: '', label: 'diseños para elegir el tuyo' },
  { to: 100, suffix: '%', label: 'en tu ordenador, sin nube' },
];

export function Stats() {
  return (
    <section className="stats" aria-label="AgentVerse en cifras">
      {STATS.map((s, i) => (
        <Reveal key={s.label} delay={i * 0.08} className="stat">
          <strong>
            <Count to={s.to} suffix={s.suffix} />
          </strong>
          <span>{s.label}</span>
        </Reveal>
      ))}
    </section>
  );
}
