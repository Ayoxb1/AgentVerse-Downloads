import { motion, useScroll, useSpring } from 'motion/react';
import { useRef } from 'react';
import { Reveal, SectionHead } from './Reveal';

const STEPS = [
  {
    title: 'Descarga el instalador',
    body: (
      <>
        Pulsa <b>Descargar</b>. Es un único archivo de unos 85 MB.
      </>
    ),
  },
  {
    title: 'Instálalo',
    body: (
      <>
        Ábrelo y sigue los pasos. Si Windows muestra «Windows protegió su PC», pulsa <b>Más información</b> y luego{' '}
        <b>Ejecutar de todos modos</b>. Sale porque el instalador aún no está firmado.
      </>
    ),
  },
  {
    title: 'Abre tu primer agente',
    body: (
      <>
        El asistente de bienvenida te deja elegir <b>Vista sencilla</b> o <b>Lienzo completo</b>, y te guía desde ahí.
      </>
    ),
  },
];

export function Steps() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 75%', 'end 55%'] });
  const scaleY = useSpring(scrollYProgress, { stiffness: 100, damping: 24 });

  return (
    <section className="section" id="empezar">
      <SectionHead
        kicker="Cómo empezar"
        title={
          <>
            En marcha en <span className="grad">tres pasos.</span>
          </>
        }
        text="Sin cuenta, sin claves y sin instalar nada más para abrir la app."
      />
      <div className="steps-wrap" ref={ref}>
        <div className="steps-rail" aria-hidden>
          <motion.div className="steps-fill" style={{ scaleY }} />
        </div>
        <ol className="steps">
        {STEPS.map((s, i) => (
          <li key={s.title}>
            <Reveal delay={i * 0.06} className="step">
              <span className="step-n" aria-hidden>
                {i + 1}
              </span>
              <div>
                <h3>{s.title}</h3>
                <p>{s.body}</p>
              </div>
            </Reveal>
          </li>
        ))}
        </ol>
      </div>
    </section>
  );
}
