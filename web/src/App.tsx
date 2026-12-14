import { MotionConfig } from 'motion/react';
import { Background } from './components/Background';
import { Cta } from './components/Cta';
import { DownloadSection } from './components/Download';
import { Faq } from './components/Faq';
import { Features } from './components/Features';
import { Footer } from './components/Footer';
import { Hero } from './components/Hero';
import { Marquee } from './components/Marquee';
import { Modes } from './components/Modes';
import { Nav } from './components/Nav';
import { Privacy } from './components/Privacy';
import { Stats } from './components/Stats';
import { Steps } from './components/Steps';
import { Themes } from './components/Themes';
import { useRelease } from './lib/release';

export default function App() {
  const release = useRelease();
  return (
    // reducedMotion="user": si el sistema pide reducir movimiento, Motion quita desplazamientos y deja solo fundidos.
    <MotionConfig reducedMotion="user">
      <a className="skip" href="#contenido">
        Saltar al contenido
      </a>
      <Background />
      <Nav version={release.version} />
      <main id="contenido">
        <Hero release={release} />
        <Marquee />
        <Stats />
        <Features />
        <Modes />
        <Themes />
        <Steps />
        <DownloadSection release={release} />
        <Privacy />
        <Faq release={release} />
        <Cta release={release} />
      </main>
      <Footer />
    </MotionConfig>
  );
}
