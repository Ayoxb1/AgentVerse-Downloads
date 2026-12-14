import type { Release } from '../lib/release';
import { primaryDownload } from './Hero';
import { Download } from './Icons';
import { MagneticLink } from './Magnetic';
import { Reveal } from './Reveal';

export function Cta({ release }: { release: Release }) {
  const dl = primaryDownload(release);
  return (
    <section className="cta">
      <Reveal className="cta-box">
        <div className="cta-ring" aria-hidden />
        <h2>
          Pon orden en tus agentes <span className="grad">hoy.</span>
        </h2>
        <p>Descárgalo y abre tu primer agente en menos de un minuto.</p>
        <MagneticLink href={dl.href} className="btn-xl">
          <dl.Icon size={20} /> {dl.label} <Download size={18} />
        </MagneticLink>
      </Reveal>
    </section>
  );
}
