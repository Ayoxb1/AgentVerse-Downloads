import { motion } from 'motion/react';
import { useState } from 'react';
import { Reveal, SectionHead } from './Reveal';

const THEMES = [
  { id: 'original', name: 'Original', text: 'Oscuro y con energía, el de siempre.', vars: { bg: '#0f0d0b', card: '#1b1815', ink: '#f6f2ee', muted: '#8f877f', accent: '#ff6a2b' } },
  { id: 'estudio', name: 'Estudio', text: 'Sobrio y ordenado para jornadas largas.', vars: { bg: '#0d1117', card: '#161b22', ink: '#e6edf3', muted: '#7d8590', accent: '#60a5fa' } },
  { id: 'papel', name: 'Papel', text: 'Claro y cálido, como un cuaderno.', vars: { bg: '#f4efe6', card: '#fffaf1', ink: '#2b241c', muted: '#8a7e6e', accent: '#c2551f' } },
];

export function Themes() {
  const [active, setActive] = useState(0);
  const t = THEMES[active];
  const style = {
    '--t-bg': t.vars.bg,
    '--t-card': t.vars.card,
    '--t-ink': t.vars.ink,
    '--t-muted': t.vars.muted,
    '--t-accent': t.vars.accent,
  } as React.CSSProperties;

  return (
    <section className="section" id="disenos">
      <SectionHead
        kicker="Tu estilo"
        title={
          <>
            Tres diseños. <span className="grad">Elige el tuyo.</span>
          </>
        }
        text="Cámbialo en Ajustes → Aspecto y tema → Diseño de la interfaz."
      />
      <Reveal className="themes">
        <div className="theme-list" role="radiogroup" aria-label="Diseño de la interfaz">
          {THEMES.map((th, i) => (
            <button
              key={th.id}
              role="radio"
              aria-checked={i === active}
              className={`theme-btn ${i === active ? 'on' : ''}`}
              onClick={() => setActive(i)}
            >
              {i === active && <motion.span layoutId="theme-ring" className="theme-ring" transition={{ type: 'spring', stiffness: 300, damping: 30 }} />}
              <span className="swatch" style={{ background: `linear-gradient(135deg, ${th.vars.bg} 50%, ${th.vars.accent} 50%)` }} />
              <span>
                <b>{th.name}</b>
                <small>{th.text}</small>
              </span>
            </button>
          ))}
        </div>
        <div className="theme-preview" style={style} aria-hidden>
          <div className="tp-top">
            <span className="tp-dot" />
            <span className="tp-dot" />
            <span className="tp-dot" />
            <span className="tp-title">AgentVerse</span>
            <span className="tp-btn">Nuevo agente</span>
          </div>
          <div className="tp-body">
            <div className="tp-card">
              <div className="tp-line strong" />
              <div className="tp-line" />
              <div className="tp-line short" />
              <div className="tp-pill">TRABAJANDO</div>
            </div>
            <div className="tp-card">
              <div className="tp-line strong" />
              <div className="tp-line short" />
              <div className="tp-check">
                <i /> Validar pedidos
              </div>
              <div className="tp-check">
                <i /> Revisar diff
              </div>
            </div>
          </div>
        </div>
      </Reveal>
    </section>
  );
}
