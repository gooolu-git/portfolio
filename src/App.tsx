import { MotionConfig } from 'framer-motion';
import { AmbientBackground } from './components/layout/AmbientBackground';
import { Footer } from './components/layout/Footer';
import { Navbar } from './components/layout/Navbar';
import { About } from './components/sections/About';
import { Contact } from './components/sections/Contact';
import { Hero } from './components/sections/Hero';
import { Projects } from './components/sections/Projects';
import { Skills } from './components/sections/Skills';

export function App() {
  return (
    <MotionConfig reducedMotion="user">
      <div className="relative isolate min-h-screen">
        <AmbientBackground />
        <Navbar />
        <main className="relative z-10">
          <Hero />
          <Projects />
          <About />
          <Skills />
          <Contact />
        </main>
        <Footer />
      </div>
    </MotionConfig>
  );
}
