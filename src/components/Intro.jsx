import { hero, person } from '../content';
import ExternalLink from './ExternalLink';
import Pile from './Pile';
import Stack from './Stack';
import './Intro.css';

// La portada y el stack comparten el panel de carbón: queda fijo al costado
// mientras se lee, y la pila que tiene adentro marca el área en la que estás.
const Intro = () => (
  <div className="intro ground-arena">
    <section id="inicio" className="hero" data-ground="arena">
      <h1 className="hero-name">
        <span className="hero-line">Lautaro</span> <span className="hero-line">Sandoval</span>
      </h1>
      <p className="hero-lead">{hero.lead}</p>
      <div className="hero-actions">
        <a className="btn btn-primary" href={`mailto:${person.email}`}>
          Escribime
        </a>
        <a className="btn" href="#sitios">
          {hero.sites}
        </a>
        <span className="hero-links">
          <ExternalLink href={person.github} brand="github">
            GitHub
          </ExternalLink>
          <ExternalLink href={person.linkedin} brand="linkedin">
            LinkedIn
          </ExternalLink>
        </span>
      </div>
      <p className="hero-place">{person.location}</p>
    </section>

    <Pile />
    <Stack />
  </div>
);

export default Intro;
