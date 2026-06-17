import { About } from './components/About';
import { Certificates } from './components/Certificates';
import { Contact } from './components/Contact';
import { Footer } from './components/Footer';
import { Hero } from './components/Hero';
import { NavBar } from './components/NavBar';
import { Projects } from './components/Projects';
import { ScrollProgress } from './components/ScrollProgress';
import { Skills } from './components/Skills';
import { profile } from './data/portfolioContent';
import { useScrollReveal } from './hooks/useScrollReveal';

export default function App() {
  useScrollReveal();

  return (
    <>
      <ScrollProgress />
      <NavBar profile={profile} />
      <main>
        <Hero profile={profile} />
        <About profile={profile} />
        <Skills />
        <Projects />
        <Certificates />
        <Contact profile={profile} />
      </main>
      <Footer profile={profile} />
      <a href="#home" className="back-to-top" aria-label="Back to top">↑</a>
    </>
  );
}
