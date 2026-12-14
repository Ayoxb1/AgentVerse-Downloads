import { motion } from 'motion/react';
import { Canvas, Chip, Git, Notes, Terminal } from './Icons';
import { Reveal, SectionHead } from './Reveal';
import { Spotlight } from './Spotlight';

const FEATURES = [
  {
    Icon: Terminal,
    title: 'Terminales de verdad',
    text: 'No es una imitación: cada nodo es una terminal real con colores, atajos y scroll. Ves de un vistazo qué agente trabaja y cuál te está esperando.',
    big: true,
    demo: 'term',
  },
  {
    Icon: Canvas,
    title: 'Un lienzo sin bordes',
    text: 'Mueve, agrupa y conecta tus terminales como quieras. Acércate o aléjate para ver todo el proyecto. Tu espacio se guarda solo.',
  },
  {
    Icon: Notes,
    title: 'Notas y tareas',
    text: 'Notas, kanban, checklist y calendario junto a tus agentes. Envía una nota a un agente en un clic.',
  },
  {
    Icon: Git,
    title: 'Git y vista web',
    text: 'Rama, cambios y commits a la vista. Abre tu web en local con tamaños de móvil, tablet y escritorio.',
  },
  {
    Icon: Chip,
    title: 'IA local si quieres',
    text: 'Conecta Ollama o LM Studio y usa modelos en tu propio equipo, sin enviar tu código fuera.',
    big: true,
    demo: 'local',
  },
];

function TermDemo() {
  const rows = [
    ['Claude Code', 'busy', 'TRABAJANDO'],
    ['Gemini CLI', 'wait', 'TE ESPERA'],
    ['Codex CLI', 'ok', 'LISTO'],
  ];
  return (
    <div className="feat-demo" aria-hidden>
      {rows.map(([n, s, l], i) => (
        <motion.div
          key={n}
          className="demo-row"
          initial={{ opacity: 0, x: -20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2 + i * 0.12 }}
        >
          <Terminal size={16} />
          <span>{n}</span>
          <span className={`pill pill-${s}`}>
            {s === 'busy' && <span className="pulse" />}
            {l}
          </span>
        </motion.div>
      ))}
    </div>
  );
}

function LocalDemo() {
  return (
    <div className="feat-demo local" aria-hidden>
      <div className="orbit">
        <span className="core">127.0.0.1</span>
        <span className="sat s1">Ollama</span>
        <span className="sat s2">LM Studio</span>
        <span className="sat s3">Tu código</span>
      </div>
    </div>
  );
}

export function Features() {
  return (
    <section className="section" id="funciones">
      <SectionHead
        kicker="Funciones"
        title={
          <>
            Deja de saltar entre <span className="grad">veinte ventanas.</span>
          </>
        }
        text="Cada agente en su terminal, y todo lo que necesitas para coordinarlos justo al lado."
      />
      <div className="bento">
        {FEATURES.map((f, i) => (
          <Reveal key={f.title} delay={(i % 3) * 0.08} className={f.big ? 'bento-big' : ''}>
            <Spotlight className="feat">
              <span className="feat-icon">
                <f.Icon size={22} />
              </span>
              <h3>{f.title}</h3>
              <p>{f.text}</p>
              {f.demo === 'term' && <TermDemo />}
              {f.demo === 'local' && <LocalDemo />}
            </Spotlight>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
