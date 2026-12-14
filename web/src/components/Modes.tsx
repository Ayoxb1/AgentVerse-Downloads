import { AnimatePresence, LayoutGroup, motion, useInView, useReducedMotion } from 'motion/react';
import { useEffect, useRef, useState } from 'react';
import { Canvas, Git, Notes, Terminal } from './Icons';
import { Reveal, SectionHead } from './Reveal';

type Mode = 'simple' | 'canvas';

const AGENTS = [
  { id: 'claude', name: 'Claude Code · backend', status: 'busy', label: 'TRABAJANDO' },
  { id: 'gemini', name: 'Gemini CLI · revisión', status: 'wait', label: 'TE ESPERA' },
  { id: 'shell', name: 'PowerShell', status: 'idle', label: 'LIBRE' },
];

const COPY: Record<Mode, { tag: string; title: string; text: string }> = {
  simple: {
    tag: 'Recomendado para empezar',
    title: 'Vista sencilla',
    text: 'Tus agentes en una lista clara. Abres uno, escribes y listo. Sin nada más que aprender.',
  },
  canvas: {
    tag: 'Para proyectos grandes',
    title: 'Lienzo completo',
    text: 'Terminales, notas, tareas, Git y vista web donde tú quieras, conectados entre sí.',
  },
};

const spring = { type: 'spring' as const, stiffness: 260, damping: 30 };

export function Modes() {
  const [mode, setMode] = useState<Mode>('simple');
  const [touched, setTouched] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { margin: '-20% 0px' });
  const reduced = useReducedMotion();

  // Cambia solo cada pocos segundos hasta que la persona toque el selector.
  useEffect(() => {
    if (touched || !inView || reduced) return;
    const t = window.setInterval(() => setMode((m) => (m === 'simple' ? 'canvas' : 'simple')), 3600);
    return () => clearInterval(t);
  }, [touched, inView, reduced]);

  const pick = (m: Mode) => {
    setTouched(true);
    setMode(m);
  };

  return (
    <section className="section" id="vistas">
      <SectionHead
        kicker="Para todos"
        title={
          <>
            Sencillo cuando empiezas. <span className="grad">Potente cuando lo necesitas.</span>
          </>
        }
        text="Cambia entre las dos vistas con un solo botón en la barra superior, cuando quieras."
      />
      <Reveal className="modes" ref={ref}>
        <div className="modes-copy">
          <div className="toggle" role="tablist" aria-label="Elige una vista">
            {(['simple', 'canvas'] as Mode[]).map((m) => (
              <button
                key={m}
                role="tab"
                aria-selected={mode === m}
                className={mode === m ? 'on' : ''}
                onClick={() => pick(m)}
              >
                {mode === m && <motion.span layoutId="toggle-pill" className="toggle-pill" transition={spring} />}
                <span className="toggle-label">
                  {m === 'simple' ? <Terminal size={16} /> : <Canvas size={16} />}
                  {COPY[m].title}
                </span>
              </button>
            ))}
          </div>
          <AnimatePresence mode="wait">
            <motion.div
              key={mode}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.3 }}
              aria-live="polite"
            >
              <span className="tag">{COPY[mode].tag}</span>
              <h3>{COPY[mode].title}</h3>
              <p>{COPY[mode].text}</p>
            </motion.div>
          </AnimatePresence>
        </div>

        <div className={`modes-preview is-${mode}`} aria-hidden>
          <LayoutGroup>
            {AGENTS.map((a) => (
              <motion.div key={a.id} layout transition={spring} className={`agent agent-${a.id}`}>
                <motion.div layout="position" className="agent-head">
                  <Terminal size={15} />
                  <span>{a.name}</span>
                  <span className={`pill pill-${a.status}`}>
                    {a.status === 'busy' && <span className="pulse" />}
                    {a.label}
                  </span>
                </motion.div>
                <AnimatePresence>
                  {mode === 'canvas' && (
                    <motion.div
                      className="agent-body"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1, transition: { delay: 0.25 } }}
                      exit={{ opacity: 0, transition: { duration: 0.1 } }}
                    >
                      <span className="sk w80" />
                      <span className="sk w60" />
                      <span className="sk w70" />
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            ))}
            <AnimatePresence>
              {mode === 'canvas' && (
                <>
                  <motion.div
                    key="note"
                    className="extra extra-note"
                    initial={{ opacity: 0, scale: 0.8, rotate: -6 }}
                    animate={{ opacity: 1, scale: 1, rotate: -2, transition: { ...spring, delay: 0.2 } }}
                    exit={{ opacity: 0, scale: 0.8, transition: { duration: 0.15 } }}
                  >
                    <Notes size={14} /> Revisar antes de subir
                  </motion.div>
                  <motion.div
                    key="git"
                    className="extra extra-git"
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1, transition: { ...spring, delay: 0.3 } }}
                    exit={{ opacity: 0, scale: 0.8, transition: { duration: 0.15 } }}
                  >
                    <Git size={14} /> main · <span className="plus">+48</span>
                  </motion.div>
                </>
              )}
            </AnimatePresence>
          </LayoutGroup>
        </div>
      </Reveal>
    </section>
  );
}
