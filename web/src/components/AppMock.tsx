import { motion, useInView, useMotionValue, useReducedMotion, useSpring, useTransform } from 'motion/react';
import { useEffect, useRef, useState } from 'react';
import { canHover } from '../lib/os';
import { Git } from './Icons';

type Line = { kind: 'cmd' | 'ok' | 'run' | 'ask' | 'note'; text: string; wait?: number };

const CLAUDE: Line[] = [
  { kind: 'cmd', text: 'Añade validación al endpoint de pedidos' },
  { kind: 'ok', text: 'Leídos 6 archivos', wait: 700 },
  { kind: 'ok', text: 'Editado src/routes/orders.ts', wait: 900 },
  { kind: 'run', text: 'Ejecutando tests…', wait: 1400 },
  { kind: 'ok', text: '24 tests pasan', wait: 600 },
];
const GEMINI: Line[] = [
  { kind: 'note', text: '', wait: 2200 },
  { kind: 'cmd', text: 'Revisa el diff y busca fallos' },
  { kind: 'ok', text: '2 sugerencias en orders.ts', wait: 1200 },
  { kind: 'ask', text: '¿Aplico los cambios? (s/n)', wait: 900 },
];

/** Reproduce las líneas una a una; las órdenes se escriben letra a letra. */
function useScript(lines: Line[], active: boolean, reduced: boolean) {
  const [step, setStep] = useState(reduced ? lines.length : 0);
  const [chars, setChars] = useState(0);

  useEffect(() => {
    if (reduced) {
      setStep(lines.length);
      return;
    }
    if (!active) return;
    let t: number;
    if (step >= lines.length) {
      t = window.setTimeout(() => {
        setStep(0);
        setChars(0);
      }, 4200);
    } else {
      const cur = lines[step];
      if (cur.kind === 'cmd' && chars < cur.text.length) {
        t = window.setTimeout(() => setChars((c) => c + 1), 28 + Math.random() * 45);
      } else {
        t = window.setTimeout(() => {
          setStep((s) => s + 1);
          setChars(0);
        }, cur.wait ?? 500);
      }
    }
    return () => clearTimeout(t);
  }, [step, chars, active, reduced, lines]);

  return { step, chars, done: step >= lines.length };
}

function Term({
  title,
  agent,
  lines,
  active,
  reduced,
  doneStatus,
}: {
  title: string;
  agent: string;
  lines: Line[];
  active: boolean;
  reduced: boolean;
  doneStatus: 'ok' | 'wait';
}) {
  const { step, chars, done } = useScript(lines, active, reduced);
  const started = step > 0 || chars > 0;
  const status = done ? doneStatus : started ? 'busy' : 'idle';
  const label = { ok: 'LISTO', wait: 'TE ESPERA', busy: 'TRABAJANDO', idle: 'LIBRE' }[status];

  return (
    <div className="term">
      <div className="term-bar">
        <span className="dots" aria-hidden>
          <i />
          <i />
          <i />
        </span>
        <span className="term-title">{title}</span>
        <motion.span key={status} className={`pill pill-${status}`} initial={{ scale: 0.6, opacity: 0 }} animate={{ scale: 1, opacity: 1 }}>
          {status === 'busy' && <span className="pulse" aria-hidden />}
          {label}
        </motion.span>
      </div>
      <div className="term-body" aria-hidden>
        <div className="prompt">
          ~/mi-proyecto $ <b>{agent}</b>
        </div>
        {lines.map((l, i) => {
          if (i > step || l.kind === 'note') return null;
          if (i === step && l.kind !== 'cmd') return null;
          const text = i === step ? l.text.slice(0, chars) : l.text;
          return (
            <motion.div key={i} className={`ln ln-${l.kind}`} initial={{ opacity: 0, x: -6 }} animate={{ opacity: 1, x: 0 }}>
              <span className="ln-mark">{{ cmd: '›', ok: '✓', run: '●', ask: '?', note: '' }[l.kind]}</span> {text}
              {i === step && <span className="caret" />}
            </motion.div>
          );
        })}
      </div>
    </div>
  );
}

export function AppMock() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { margin: '-10% 0px' });
  const reduced = !!useReducedMotion();

  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const rx = useSpring(useTransform(my, [-0.5, 0.5], [7, -7]), { stiffness: 120, damping: 18 });
  const ry = useSpring(useTransform(mx, [-0.5, 0.5], [-9, 9]), { stiffness: 120, damping: 18 });

  const move = (e: React.PointerEvent) => {
    if (reduced || !canHover() || !ref.current) return;
    const r = ref.current.getBoundingClientRect();
    mx.set((e.clientX - r.left) / r.width - 0.5);
    my.set((e.clientY - r.top) / r.height - 0.5);
  };
  const leave = () => {
    mx.set(0);
    my.set(0);
  };

  return (
    <div className="mock-stage" ref={ref} onPointerMove={move} onPointerLeave={leave}>
      <div className="mock-glow" aria-hidden />
      <motion.div
        className="mock"
        role="img"
        aria-label="Vista previa de AgentVerse: dos agentes trabajando en terminales, con tareas, una nota y el estado de Git al lado"
        style={{ rotateX: rx, rotateY: ry }}
        initial={{ opacity: 0, y: 60, rotateX: 18, scale: 0.94 }}
        animate={{ opacity: 1, y: 0, rotateX: 0, scale: 1 }}
        transition={{ duration: 1.1, delay: 0.35, ease: [0.22, 1, 0.36, 1] }}
      >
        <div className="mock-top">
          <span className="dots" aria-hidden>
            <i />
            <i />
            <i />
          </span>
          <span className="mock-name">AgentVerse · mi-proyecto</span>
          <span className="seg" aria-hidden>
            <span className="on">Lienzo</span>
            <span>Vista sencilla</span>
          </span>
        </div>
        <div className="mock-canvas">
          <svg className="wires" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden>
            <motion.path
              d="M48 30 C 56 30, 54 22, 62 22"
              initial={{ pathLength: 0 }}
              animate={{ pathLength: 1 }}
              transition={{ duration: 1.4, delay: 1.4 }}
            />
            <motion.path
              d="M30 62 C 30 74, 40 78, 48 82"
              initial={{ pathLength: 0 }}
              animate={{ pathLength: 1 }}
              transition={{ duration: 1.4, delay: 1.8 }}
            />
          </svg>
          <div className="mock-col">
            <Term title="Claude Code · backend" agent="claude" lines={CLAUDE} active={inView} reduced={reduced} doneStatus="ok" />
            <Term title="Gemini CLI · revisión" agent="gemini" lines={GEMINI} active={inView} reduced={reduced} doneStatus="wait" />
          </div>
          <div className="mock-side">
            <motion.div className="card-mini float-a" initial={{ opacity: 0, x: 30 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.9 }}>
              <div className="mini-head">Tareas</div>
              <ul className="tasks">
                <li className="done">Validar pedidos</li>
                <li className="doing">Revisar diff</li>
                <li>Publicar</li>
              </ul>
            </motion.div>
            <motion.div className="card-mini note float-b" initial={{ opacity: 0, x: 30 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 1.05 }}>
              <div className="mini-head">Nota</div>
              <p>Que Gemini revise todo lo que toque Claude antes de subirlo.</p>
            </motion.div>
            <motion.div className="card-mini float-c" initial={{ opacity: 0, x: 30 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 1.2 }}>
              <div className="mini-head">
                <Git size={14} /> Git · main
              </div>
              <div className="git-row">
                <b>3</b> archivos · <span className="plus">+48</span> <span className="minus">−12</span>
              </div>
              <div className="git-last">última: «añade validación»</div>
            </motion.div>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
