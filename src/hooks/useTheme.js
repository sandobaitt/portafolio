import { useCallback, useEffect, useState } from 'react';

const root = document.documentElement;
const readTheme = () => (root.dataset.theme === 'dark' ? 'dark' : 'light');

// El sitio es claro para todos; el oscuro se elige con el botón. Esa elección
// se guarda y el script de index.html la aplica antes del primer render.
export function useTheme() {
  const [theme, setTheme] = useState(readTheme);

  // Varios componentes usan este hook: todos siguen el atributo data-theme, así
  // un cambio en uno llega a los demás.
  useEffect(() => {
    const observer = new MutationObserver(() => setTheme(readTheme()));
    observer.observe(root, { attributes: true, attributeFilter: ['data-theme'] });
    return () => observer.disconnect();
  }, []);

  const toggle = useCallback(() => {
    const next = readTheme() === 'dark' ? 'light' : 'dark';
    root.dataset.theme = next;
    document.querySelector('meta[name="theme-color"]')?.setAttribute('content', next === 'dark' ? '#272727' : '#e2d8c6');
    try {
      localStorage.setItem('tema', next);
    } catch {
      // Sin almacenamiento el tema dura lo que dura la pestaña.
    }
    setTheme(next);
  }, []);

  return [theme, toggle];
}
