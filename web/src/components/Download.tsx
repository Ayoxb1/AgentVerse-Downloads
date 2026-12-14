import { AnimatePresence, motion } from 'motion/react';
import { useState } from 'react';
import { detectOS } from '../lib/os';
import { mb, type Asset, type Release } from '../lib/release';
import { Apple, Check, Copy, Download as DownloadIcon, Info, Linux, Windows } from './Icons';
import { MagneticLink } from './Magnetic';
import { Reveal, SectionHead } from './Reveal';

type Tab = 'windows' | 'mac' | 'linux';

function Sha({ value }: { value: string }) {
  const [copied, setCopied] = useState<'ok' | 'err' | null>(null);
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(value);
      setCopied('ok');
    } catch {
      setCopied('err');
    }
    window.setTimeout(() => setCopied(null), 1800);
  };
  return (
    <div className="sha">
      <span className="sha-label">SHA-256</span>
      <code>{value}</code>
      <button className="sha-copy" onClick={copy} aria-label="Copiar el SHA-256">
        <AnimatePresence mode="wait" initial={false}>
          <motion.span key={copied ?? 'idle'} initial={{ scale: 0.5, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} exit={{ scale: 0.5, opacity: 0 }}>
            {copied === 'ok' ? <Check size={16} /> : <Copy size={16} />}
          </motion.span>
        </AnimatePresence>
        <span>{copied === 'ok' ? 'Copiado' : copied === 'err' ? 'No se pudo' : 'Copiar'}</span>
      </button>
    </div>
  );
}

function AssetRow({ asset, label, primary }: { asset: Asset; label: string; primary?: boolean }) {
  return (
    <div className="asset">
      <div className="asset-info">
        <b>{label}</b>
        <span>
          {asset.name} · {mb(asset.size)}
        </span>
      </div>
      {primary ? (
        <MagneticLink href={asset.url}>
          <DownloadIcon size={18} /> Descargar
        </MagneticLink>
      ) : (
        <a className="btn btn-ghost" href={asset.url}>
          <DownloadIcon size={18} /> Descargar
        </a>
      )}
      {asset.sha && <Sha value={asset.sha} />}
    </div>
  );
}

function Soon({ what }: { what: string }) {
  return (
    <div className="soon">
      <span className="soon-badge">Pronto</span>
      <p>La versión para {what} todavía no se ha publicado. Llegará cuando esté probada en equipos reales.</p>
    </div>
  );
}

export function DownloadSection({ release }: { release: Release }) {
  const os = detectOS();
  const [tab, setTab] = useState<Tab>(os === 'mac' ? 'mac' : os === 'linux' ? 'linux' : 'windows');
  const tabs: { id: Tab; label: string; Icon: typeof Windows; ready: boolean }[] = [
    { id: 'windows', label: 'Windows', Icon: Windows, ready: !!release.windows },
    { id: 'mac', label: 'macOS', Icon: Apple, ready: !!(release.macArm || release.macIntel) },
    { id: 'linux', label: 'Linux', Icon: Linux, ready: !!(release.appImage || release.deb || release.rpm) },
  ];

  return (
    <section className="section" id="descargar">
      <SectionHead
        kicker="Descarga"
        title={
          <>
            Llévate <span className="grad">AgentVerse.</span>
          </>
        }
        text={
          <>
            {release.prerelease ? 'Versión preliminar' : 'Versión'} <b>v{release.version}</b>, gratis. Te contamos lo que aún no está listo.
          </>
        }
      />
      <Reveal className="dl">
        <div className="dl-tabs" role="tablist" aria-label="Sistema operativo">
          {tabs.map((t) => (
            <button
              key={t.id}
              role="tab"
              id={`tab-${t.id}`}
              aria-selected={tab === t.id}
              aria-controls="dl-panel"
              className={tab === t.id ? 'on' : ''}
              onClick={() => setTab(t.id)}
            >
              {tab === t.id && <motion.span layoutId="dl-pill" className="dl-pill" transition={{ type: 'spring', stiffness: 300, damping: 30 }} />}
              <span className="dl-tab-label">
                <t.Icon size={18} /> {t.label}
                {!t.ready && <small>Pronto</small>}
              </span>
            </button>
          ))}
        </div>

        <div className="dl-panel" id="dl-panel" role="tabpanel" aria-labelledby={`tab-${tab}`}>
          <AnimatePresence mode="wait">
            <motion.div key={tab} initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }} transition={{ duration: 0.28 }}>
              {tab === 'windows' &&
                (release.windows ? (
                  <>
                    <AssetRow asset={release.windows} label="Windows 10 u 11 · 64 bits" primary />
                    <p className="hint">
                      <Info size={16} /> El instalador aún no está firmado. Si Windows avisa, pulsa <b>Más información</b> y{' '}
                      <b>Ejecutar de todos modos</b>.
                    </p>
                  </>
                ) : (
                  <Soon what="Windows" />
                ))}
              {tab === 'mac' &&
                (release.macArm || release.macIntel ? (
                  <>
                    {release.macArm && <AssetRow asset={release.macArm} label="Apple Silicon (M1 o posterior)" primary />}
                    {release.macIntel && <AssetRow asset={release.macIntel} label="Mac con Intel" primary={!release.macArm} />}
                    <p className="hint">
                      <Info size={16} /> Aún no está firmada por Apple. La primera vez, haz clic derecho sobre la app y elige <b>Abrir</b>.
                    </p>
                  </>
                ) : (
                  <Soon what="macOS" />
                ))}
              {tab === 'linux' &&
                (release.appImage || release.deb || release.rpm ? (
                  <>
                    {release.appImage && <AssetRow asset={release.appImage} label="AppImage · cualquier distribución" primary />}
                    {release.deb && <AssetRow asset={release.deb} label="Ubuntu, Debian y derivadas (.deb)" />}
                    {release.rpm && <AssetRow asset={release.rpm} label="Fedora, openSUSE y derivadas (.rpm)" />}
                  </>
                ) : (
                  <Soon what="Linux" />
                ))}
            </motion.div>
          </AnimatePresence>
        </div>

        <ul className="dl-notes">
          <li>
            <Check size={16} /> Para usar un agente necesitas instalarlo por tu cuenta (por ejemplo Claude Code o Gemini CLI). Algunos piden su propia cuenta.
          </li>
          <li>
            <Check size={16} /> Comprueba que el archivo es el original comparando su SHA-256 con el de esta página.
          </li>
        </ul>
        <a className="link-arrow" href={release.url.replace(/\/tag\/.*/, '')}>
          Ver todas las versiones y novedades →
        </a>
      </Reveal>
    </section>
  );
}
