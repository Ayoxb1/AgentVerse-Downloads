import { RELEASES_URL } from '../lib/release';
import { Logo } from './Icons';

export function Footer() {
  return (
    <footer className="footer">
      <div className="footer-inner">
        <span className="brand">
          <Logo size={22} /> AgentVerse
        </span>
        <nav aria-label="Pie de página">
          <a href="#funciones">Funciones</a>
          <a href="#empezar">Cómo empezar</a>
          <a href="#preguntas">Preguntas</a>
          <a href={RELEASES_URL}>Versiones</a>
        </nav>
        <small>© 2026 AgentVerse. Todos los derechos reservados.</small>
      </div>
    </footer>
  );
}
