import { EyeOff, House, Shield, UserOff } from './Icons';
import { Reveal, SectionHead } from './Reveal';
import { Spotlight } from './Spotlight';

const ITEMS = [
  { Icon: House, title: 'Solo en tu equipo', text: 'El servidor interno solo escucha en tu propio ordenador (127.0.0.1).' },
  { Icon: UserOff, title: 'Sin cuenta', text: 'No te registras en nada para usar AgentVerse.' },
  { Icon: EyeOff, title: 'Sin telemetría', text: 'No enviamos datos de uso que no hayas pedido.' },
  { Icon: Shield, title: 'Con frenos', text: 'Te pide confirmación antes de borrar o hacer algo delicado.' },
];

export function Privacy() {
  return (
    <section className="section" id="privacidad">
      <SectionHead
        kicker="Privacidad"
        title={
          <>
            Tu código se queda <span className="grad">en tu equipo.</span>
          </>
        }
        text="AgentVerse trabaja en local. Lo que hablen tus agentes con sus servicios depende de cada agente."
      />
      <div className="privacy">
        {ITEMS.map((it, i) => (
          <Reveal key={it.title} delay={i * 0.07}>
            <Spotlight className="feat small">
              <span className="feat-icon">
                <it.Icon size={20} />
              </span>
              <h3>{it.title}</h3>
              <p>{it.text}</p>
            </Spotlight>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
