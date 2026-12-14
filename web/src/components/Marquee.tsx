const AGENTS = ['Claude Code', 'Codex CLI', 'Gemini CLI', 'Aider', 'OpenCode', 'Ollama', 'LM Studio', 'PowerShell', 'Bash', 'Zsh'];

export function Marquee() {
  return (
    <section className="marquee-wrap" aria-label="Agentes que puedes abrir">
      <p className="marquee-title">Abre cualquier agente que uses desde la terminal</p>
      <div className="marquee">
        <div className="marquee-track">
          {[...AGENTS, ...AGENTS].map((a, i) => (
            <span key={i} className="chip" aria-hidden={i >= AGENTS.length || undefined}>
              <span className="chip-dot" />
              {a}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
