import { learning } from '../content';
import ExternalLink from './ExternalLink';
import './Learning.css';

const Learning = () => (
  <section
    id="aprendo"
    className="section ground-carbon layer"
    data-ground="carbon"
    aria-labelledby="aprendo-title"
    style={{ '--layer-prev': 'var(--ground-papel)' }}
  >
    <span className="layer-fill" aria-hidden="true" data-scrub="" />
    <div className="wrap">
      <header className="section-head">
        <h2 id="aprendo-title" className="section-title">
          {learning.title}
        </h2>
        <p className="section-sub">{learning.intro}</p>
      </header>

      <ol className="events">
        {learning.items.map((item) => (
          <li key={item.id} className={`event ${item.featured ? 'event--main' : ''}`}>
            <time className="event-date" dateTime={item.date}>
              {item.month}
            </time>
            <div className="event-head">
              <h3 className="event-name">{item.name}</h3>
              <p className="event-role">{item.role}</p>
            </div>
            {(item.text || item.link) && (
              <div className="event-body">
                {item.text && <p className="event-text">{item.text}</p>}
                {item.link && (
                  <p>
                    <ExternalLink href={item.link.url}>{item.link.text}</ExternalLink>
                  </p>
                )}
              </div>
            )}
            {item.photo && (
              <div className="event-photo">
                <img
                  className="photo"
                  src={item.photo.src}
                  alt={item.photo.alt}
                  width={item.photo.width}
                  height={item.photo.height}
                  loading="lazy"
                  decoding="async"
                  style={{ objectPosition: item.photo.focus }}
                />
              </div>
            )}
          </li>
        ))}
      </ol>
    </div>
  </section>
);

export default Learning;
