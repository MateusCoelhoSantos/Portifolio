import { LangProvider, useI18n } from './i18n';
import { useMotion } from './hooks/useMotion';
import { useGithubRepos } from './hooks/useGithubRepos';
import { useSmoothAnchors } from './hooks/useSmoothAnchors';
import { Header } from './components/Header';
import { About, Experience, Hero, Skills } from './components/Sections';
import { Projects } from './components/Projects';
import { Architecture } from './components/Architecture';
import { Contact } from './components/Contact';
import { Footer } from './components/Footer';

function Page() {
  const { lang, t } = useI18n();
  const repos = useGithubRepos();
  useSmoothAnchors();
  useMotion(`${lang}:${Object.keys(repos).length}`);
  return (
    <>
      <a href="#main" className="skip">{t('nav.skip')}</a>
      <Header />
      <main id="main">
        <Hero />
        <About />
        <Experience />
        <Projects repos={repos} />
        <Architecture />
        <Skills />
        <Contact />
      </main>
      <Footer />
    </>
  );
}

export default function App() {
  return <LangProvider><Page /></LangProvider>;
}
