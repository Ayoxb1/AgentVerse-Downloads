import { motion } from 'motion/react';
import { useMemo } from 'react';
import type { Release } from '../lib/release';
import { mb } from '../lib/release';
import { detectOS } from '../lib/os';
import { AppMock } from './AppMock';
import { Apple, Arrow, Check, Download, Linux, Windows } from './Icons';
import { MagneticLink } from './Magnetic';

const word = {
  hidden: { opacity: 0, y: '0.6em', filter: 'blur(10px)' },
  show: { opacity: 1, y: 0, filter: 'blur(0px)', transition: { duration: 0.8, ease: [0.22, 1, 0.36, 1] as const } },
};

export function primaryDownload(rel: Release) {
  const os = detectOS();
  if (os === 'mac' && (rel.macArm || rel.macIntel)) {
    const a = rel.macArm ?? rel.macIntel!;
    return { href: a.url, label: 'Descargar para macOS', size: mb(a.size), Icon: Apple, onlyWindows: false };
  }
  if (os === 'linux' && rel.appImage) {
    return { href: rel.appImage.url, label: 'Descargar para Linux', size: mb(rel.appImage.size), Icon: Linux, onlyWindows: false };
  }
  const w = rel.windows;
  return {
    href: w?.url ?? rel.url,
    label: 'Descargar para Windows',
    size: w ? mb(w.size) : '',
    Icon: Windows,
    onlyWindows: os !== 'windows' && !rel.macArm && !rel.macIntel && !rel.appImage,
  };
}

export function Hero({ release }: { release: Release }) {
  const dl = useMemo(() => primaryDownload(release), [release]);
  const line1 = ['Todos', 'tus', 'agentes,'];
  const line2 = ['en', 'un', 'solo'];

  return (
    <section className="hero" id="inicio">
      <div className="hero-copy">
        <motion.a
          href={release.url}
          className="badge"
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
        >
          <span className="badge-dot" aria-hidden />
          <b>v{release.version}</b> {release.prerelease ? 'Versión preliminar' : 'Ya disponible'}
          <Arrow size={14} />
        </motion.a>

        <motion.h1 initial="hidden" animate="show" transition={{ staggerChildren: 0.08, delayChildren: 0.15 }}>
          <span className="h1-line">
            {line1.map((w) => (
              <motion.span key={w} variants={word} className="w">
                {w}
              </motion.span>
            ))}
          </span>
          <span className="h1-line">
            {line2.map((w) => (
              <motion.span key={w} variants={word} className="w">
                {w}
              </motion.span>
            ))}
            <motion.span variants={word} className="w grad">
              lienzo.
            </motion.span>
          </span>
        </motion.h1>

        <motion.p className="lead" initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.7, duration: 0.7 }}>
          Claude Code, Codex, Gemini, Aider o tu terminal de siempre, uno al lado del otro. Con notas, tareas y Git a la vista. Todo corre en
          tu ordenador.
        </motion.p>

        <motion.div className="cta-row" initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.85, duration: 0.7 }}>
          <MagneticLink href={dl.href} className="btn-xl">
            <dl.Icon size={20} />
            {dl.label}
            {dl.size && <span className="btn-meta">· {dl.size}</span>}
            <Download size={18} />
          </MagneticLink>
          <a className="btn btn-ghost btn-xl" href="#empezar">
            Ver cómo empezar
          </a>
        </motion.div>

        {dl.onlyWindows && (
          <p className="os-note">De momento solo hay instalador para Windows 10 y 11 (64 bits). macOS y Linux llegarán más adelante.</p>
        )}

        <motion.ul className="trust" initial="hidden" animate="show" transition={{ staggerChildren: 0.08, delayChildren: 1 }}>
          {['Sin cuenta', 'Funciona en local', 'Gratis', 'En español e inglés'].map((t) => (
            <motion.li key={t} variants={{ hidden: { opacity: 0, y: 8 }, show: { opacity: 1, y: 0 } }}>
              <Check size={16} /> {t}
            </motion.li>
          ))}
        </motion.ul>
      </div>
      <AppMock />
    </section>
  );
}
