import { useEffect, useState } from 'react';
import { stack } from '../content';
import './Pile.css';

// La pila isométrica: un piso por área del stack, de la web para abajo, y un
// bloque punteado arriba para lo que viene. Cada piso lleva a su área. En la
// portada está cerrada; cuando empieza el stack se abre y el piso que se está
// leyendo sale invertido.
//
// Medidas en unidades del dibujo; Pile.css las pasa a pantalla con --u.
const W = 170; // medio ancho
const H = W * 0.5774; // medio alto de la cara de arriba (isométrica)
const D = 54; // alto de un piso

const SHAPE = {
  top: `M0 ${-H}L${W} 0L0 ${H}L${-W} 0Z`,
  left: `M${-W} 0L0 ${H}V${H + D}L${-W} ${D}Z`,
  right: `M0 ${H}L${W} 0V${D}L0 ${H + D}Z`,
  edges: `M${-W} 0L0 ${H}L${W} 0M0 ${H}V${H + D}`,
  outline: `M0 ${-H}L${W} 0V${D}L0 ${H + D}L${-W} ${D}V0Z`,
};

const Block = ({ label, note }) => (
  <svg viewBox={`${-W} ${-H} ${2 * W} ${2 * H + D}`} aria-hidden="true" focusable="false">
    <path className="floor-top" d={SHAPE.top} />
    <path className="floor-left" d={SHAPE.left} />
    <path className="floor-right" d={SHAPE.right} />
    <path className="floor-edges" d={SHAPE.edges} />
    <path className="floor-outline" d={SHAPE.outline} />
    {/* Los textos van acostados sobre cada cara. */}
    <text className="floor-label" transform={`matrix(0.866 0.5 0 1 ${-W} 0)`} x="17" y="43.5">
      {label}
    </text>
    {note && (
      <text className="floor-note" transform={`matrix(0.866 -0.5 0 1 0 ${H})`} x="17" y="33">
        {note}
      </text>
    )}
  </svg>
);

// El área que cruza la mitad de la pantalla; -1 mientras se ve la portada.
function useReadingArea() {
  const [current, setCurrent] = useState(-1);

  useEffect(() => {
    let frame = 0;
    const measure = () => {
      frame = 0;
      const line = window.innerHeight * 0.45;
      setCurrent(
        stack.areas.findLastIndex((a) => {
          const el = document.getElementById(`stack-${a.id}`);
          return el && el.getBoundingClientRect().top <= line;
        }),
      );
    };
    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(measure);
    };
    measure();
    window.addEventListener('scroll', schedule, { passive: true });
    window.addEventListener('resize', schedule);
    return () => {
      window.removeEventListener('scroll', schedule);
      window.removeEventListener('resize', schedule);
      cancelAnimationFrame(frame);
    };
  }, []);

  return current;
}

const Pile = () => {
  const current = useReadingArea();
  const shown = Math.max(current, 0); // en la portada, el piso de la web

  return (
    <nav className="panel ground-carbon" aria-label="Áreas del stack">
      <div className="pile" data-open={current >= 0 || undefined}>
        <a className="floor floor--next" href="#aprendo" aria-label={stack.next.name} style={{ '--i': -1 }}>
          <Block label={stack.next.label} />
        </a>
        {stack.areas.map((area, i) => (
          <a
            key={area.id}
            className="floor"
            href={`#stack-${area.id}`}
            aria-label={area.name}
            aria-current={i === current ? 'true' : undefined}
            data-on={i === shown || undefined}
            data-below={i > shown || undefined}
            style={{ '--i': i }}
          >
            <Block label={area.label} note={area.note} />
          </a>
        ))}
      </div>
    </nav>
  );
};

export default Pile;
