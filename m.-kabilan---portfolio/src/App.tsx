import { useState } from 'react';
import { AnimatePresence } from 'motion/react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Skills from './components/Skills';
import CurrentlyLearning from './components/CurrentlyLearning';
import Projects from './components/Projects';
import Achievements from './components/Achievements';
import Contact from './components/Contact';
import Footer from './components/Footer';
import ResumeModal from './components/ResumeModal';

export default function App() {
  const [isResumeOpen, setIsResumeOpen] = useState(false);

  const handleOpenResume = () => {
    setIsResumeOpen(true);
  };

  const handleCloseResume = () => {
    setIsResumeOpen(false);
  };

  return (
    <div id="app-root" className="min-h-screen bg-background text-on-background font-sans relative select-none">
      
      {/* Floating Sticky Top Nav Bar */}
      <Navbar onOpenResume={handleOpenResume} />

      {/* Main Content Sections */}
      <main id="main-content">
        <Hero onOpenResume={handleOpenResume} />
        <About />
        <Skills />
        <CurrentlyLearning />
        <Projects />
        <Achievements />
        <Contact onOpenResume={handleOpenResume} />
      </main>

      {/* Bottom Footer Section */}
      <Footer />

      {/* Interactive Resume Modal Dialog Overlay */}
      <AnimatePresence>
        {isResumeOpen && (
          <ResumeModal onClose={handleCloseResume} />
        )}
      </AnimatePresence>

    </div>
  );
}
