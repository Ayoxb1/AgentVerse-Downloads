import { motion, useMotionValueEvent, useScroll } from 'motion/react';
import { useState } from 'react';
import { Download, Logo } from './Icons';

const links = [
  ['#funciones', 'Funciones'],
  ['#vistas', 'Vistas'],
  ['#empezar', 'Cómo empezar'],
  ['#preguntas', 'Preguntas'],
];

export function Nav({ version }: { version: string }) {
  const { scrollY } = useScroll();
  const [scrolled, setScrolled] = useState(false);
  useMotionValueEvent(scrollY, 'change', (v) => setScrolled(v > 24));

  return (
    <motion.header
      className={`nav ${scrolled ? 'is-scrolled' : ''}`}
      initial={{ y: -40, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
    >
      <div className="nav-inner">
        <a href="#inicio" className="brand" aria-label="AgentVerse, ir al inicio">
          <Logo />
          <span>AgentVerse</span>
          <span className="brand-version">v{version}</span>
        </a>
        <nav aria-label="Secciones" className="nav-links">
          {links.map(([href, label]) => (
            <a key={href} href={href}>
              {label}
            </a>
          ))}
        </nav>
        <a className="btn btn-primary btn-sm" href="#descargar">
          <Download size={16} /> Descargar
        </a>
      </div>
    </motion.header>
  );
}
