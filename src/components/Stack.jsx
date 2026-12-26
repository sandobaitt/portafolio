import { stack } from '../content';
import ExternalLink from './ExternalLink';
import './Stack.css';

const Stack = () => (
  <section id="stack" className="stack" data-ground="arena" aria-labelledby="stack-title">
    <header className="stack-head">
      <h2 id="stack-title" className="section-title">
        {stack.title}
      </h2>
      <p className="section-sub">{stack.intro}</p>
    </header>

    {stack.areas.map((area) => (
      <article key={area.id} id={`stack-${area.id}`} className="area" aria-labelledby={`stack-${area.id}-name`}>
        <h3 id={`stack-${area.id}-name`} className="area-name">
          {area.name}
        </h3>
        <p className="area-text">{area.text}</p>
        <ul className="area-tools" aria-label="Herramientas">
          {area.tools.map((tool) => (
            <li key={tool}>{tool}</li>
          ))}
        </ul>
        <ul className="area-uses" aria-label="En qué las usé">
          {area.uses.map((use) => (
            <li key={use.name}>
              <p className="use-name">
                {use.url ? <ExternalLink href={use.url}>{use.name}</ExternalLink> : use.name}
              </p>
              <p className="use-text">{use.text}</p>
            </li>
          ))}
        </ul>
      </article>
    ))}
  </section>
);

export default Stack;
