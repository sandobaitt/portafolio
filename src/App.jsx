import TopBar from './components/TopBar';
import Intro from './components/Intro';
import Sites from './components/Sites';
import Learning from './components/Learning';
import About from './components/About';
import GithubActivity from './components/GithubActivity';
import Contact from './components/Contact';
import Duotone from './components/Duotone';
import { sections } from './content';
import { useScrollSections } from './hooks/useScrollSections';
import { useScrubFallback } from './hooks/useScrubFallback';
import { useSwarmBuild } from './hooks/useSwarmBuild';

const ids = sections.map((s) => s.id);

function App() {
  const { active, ground } = useScrollSections(ids);
  useScrubFallback();
  useSwarmBuild();

  return (
    <>
      <a className="skip-link" href="#contenido">
        Saltar al contenido
      </a>
      <Duotone />
      <TopBar active={active} ground={ground} />
      <main id="contenido">
        <Intro />
        <Sites />
        <Learning />
        <About />
        <GithubActivity />
        <Contact />
      </main>
    </>
  );
}

export default App;
