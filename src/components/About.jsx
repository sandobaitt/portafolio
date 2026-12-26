import { about, person } from '../content';
import Decode from './Decode';
import './About.css';

const About = () => (
  <section id="sobre-mi" className="section ground-arena" data-ground="arena" aria-labelledby="sobre-mi-title">
    <div className="wrap about">
      <div className="about-photo">
        <img
          className="photo"
          src="/profile.webp"
          alt={person.name}
          width="640"
          height="853"
          loading="lazy"
          decoding="async"
        />
      </div>

      <div className="about-body">
        <h2 id="sobre-mi-title" className="section-title">
          {about.title}
        </h2>
        <p className="about-lead">{about.lead}</p>
        {about.paragraphs.map((p) => (
          <p key={p.slice(0, 24)} className="about-p">
            {p}
          </p>
        ))}
        <p className="about-p">
          {about.security.map((part, i) =>
            typeof part === 'string' ? (
              part
            ) : (
              <a key={i} href={part.url} target="_blank" rel="noopener noreferrer" aria-label={part.text}>
                <Decode text={part.text} />
              </a>
            ),
          )}
        </p>

        <dl className="about-facts">
          {about.facts.map((f) => (
            <div key={f.term}>
              <dt>{f.term}</dt>
              <dd>{f.value}</dd>
            </div>
          ))}
        </dl>
      </div>
    </div>
  </section>
);

export default About;
