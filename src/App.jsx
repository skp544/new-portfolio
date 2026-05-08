import { Helmet } from 'react-helmet-async';
import { Navbar } from './components/layout/Navbar';
import { Footer } from './components/layout/Footer';
import { ScrollProgress } from './components/layout/ScrollProgress';
import { BackToTop } from './components/layout/BackToTop';
import { CustomCursor } from './components/effects/CustomCursor';
import { Hero } from './components/sections/Hero';
import { About } from './components/sections/About';
import { Skills } from './components/sections/Skills';
import { Experience } from './components/sections/Experience';
import { Education } from './components/sections/Education';
import { Projects } from './components/sections/Projects';
import { Leadership } from './components/sections/Leadership';
import { Contact } from './components/sections/Contact';
import { personal } from './data/personal';

export default function App() {
  return (
    <>
      <Helmet>
        <title>{personal.name} — Full Stack Developer & Technical Team Lead</title>
        <meta name="description" content={personal.tagline} />
      </Helmet>

      <ScrollProgress />
      <CustomCursor />
      <Navbar />

      <main className="relative">
        <Hero />
        <About />
        <Skills />
        <Experience />
        <Education />
        <Projects />
        <Leadership />
        <Contact />
      </main>

      <Footer />
      <BackToTop />
    </>
  );
}
