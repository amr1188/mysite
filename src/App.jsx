import { AppProvider, useApp } from './context/AppContext';
import Navbar from './components/Navbar';
import SectionRail from './components/SectionRail';
import Hero from './components/Hero';
import Marquee from './components/Marquee';
import About from './components/About';
import Skills from './components/Skills';
import Timeline from './components/Timeline';
import Services from './components/Services';
import Projects from './components/Projects';
import QuoteBand from './components/QuoteBand';
import Contact from './components/Contact';
import Footer from './components/Footer';
import ToTop from './components/ToTop';

const TECH_WORDS = [
  'AWS',
  'Docker',
  'Kubernetes',
  'CI/CD',
  'Linux',
  'Ansible',
  'Python',
  'FastAPI',
  'React',
  'Git',
];

function Site() {
  const { t } = useApp();

  return (
    <>
      <a className="skip-link" href="#main">
        {t.ui.skip}
      </a>

      <Navbar />
      <SectionRail />

      <main id="main">
        <Hero />
        <Marquee items={TECH_WORDS} />
        <About />
        <Skills />
        <Timeline />
        <Services />
        <Projects />
        <QuoteBand />
        <Contact />
      </main>

      <Footer />
      <ToTop />
    </>
  );
}

export default function App() {
  return (
    <AppProvider>
      <Site />
    </AppProvider>
  );
}
