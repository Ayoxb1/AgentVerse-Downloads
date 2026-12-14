import { AnimatePresence, motion } from 'motion/react';
import { useId, useState, type ReactNode } from 'react';
import type { Release } from '../lib/release';
import { Chevron } from './Icons';
import { Reveal, SectionHead } from './Reveal';

function Item({ q, children }: { q: string; children: ReactNode }) {
  const [open, setOpen] = useState(false);
  const id = useId();
  return (
    <div className={`faq-item ${open ? 'open' : ''}`}>
      <button aria-expanded={open} aria-controls={id} onClick={() => setOpen((o) => !o)}>
        <span>{q}</span>
        <motion.span animate={{ rotate: open ? 180 : 0 }} className="faq-chev">
          <Chevron size={18} />
        </motion.span>
      </button>
      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            id={id}
            className="faq-a"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
          >
            <p>{children}</p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export function Faq({ release }: { release: Release }) {
  const exe = release.windows?.name ?? 'AgentVerse-Windows-x64.exe';
  const macLinux = !!(release.macArm || release.macIntel || release.appImage);
  return (
    <section className="section narrow" id="preguntas">
      <SectionHead kicker="Preguntas" title="Lo que suele preguntarse." />
      <Reveal className="faq">
        <Item q="¿Cuánto cuesta?">La versión preliminar se descarga gratis desde esta página.</Item>
        <Item q="¿Necesito Claude, Gemini u otro agente?">
          Para abrir AgentVerse, no. Para trabajar con un agente concreto, sí tienes que tenerlo instalado en tu equipo, y algunos piden su propia
          cuenta. También puedes usar solo la terminal de tu sistema.
        </Item>
        <Item q="¿Por qué Windows me avisa al instalarlo?">
          Porque el instalador todavía no está firmado digitalmente. Pulsa «Más información» y «Ejecutar de todos modos». Si quieres asegurarte de
          que el archivo es el original, compara su SHA-256 con el de esta página.
        </Item>
        <Item q="¿Cómo compruebo el SHA-256?">
          En PowerShell, dentro de la carpeta de descargas, escribe <code>Get-FileHash .\{exe}</code> y compara el resultado con el código de la
          sección de descarga.
        </Item>
        <Item q="¿Hay versión para Mac o Linux?">
          {macLinux
            ? 'Sí, en la sección de descarga. Son versiones preliminares: si algo falla en tu equipo, cuéntanoslo.'
            : 'Todavía no se ha publicado. Llegarán cuando estén probadas en equipos reales.'}
        </Item>
        <Item q="¿Puedo cambiar entre vista sencilla y lienzo?">
          Sí, en cualquier momento con el botón «Vista sencilla» / «Lienzo» de la barra superior.
        </Item>
      </Reveal>
    </section>
  );
}
