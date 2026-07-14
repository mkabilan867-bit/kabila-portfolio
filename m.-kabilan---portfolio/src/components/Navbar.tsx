import { useState, useEffect } from 'react';
import { Menu, X, Download } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface NavbarProps {
  onOpenResume: () => void;
}

export default function Navbar({ onOpenResume }: NavbarProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('home');
  const [isScrolled, setIsScrolled] = useState(false);

  const navItems = [
    { id: 'home', label: 'Home' },
    { id: 'about', label: 'About' },
    { id: 'skills', label: 'Skills' },
    { id: 'experience', label: 'Experience' },
    { id: 'projects', label: 'Projects' },
    { id: 'contact', label: 'Contact' }
  ];

  useEffect(() => {
    const handleScroll = () => {
      // Check scroll depth for visual styling
      setIsScrolled(window.scrollY > 20);

      // Track active section
      const scrollPosition = window.scrollY + 120; // offset for navbar
      for (const item of navItems) {
        const el = document.getElementById(item.id);
        if (el) {
          const top = el.offsetTop;
          const height = el.offsetHeight;
          if (scrollPosition >= top && scrollPosition < top + height) {
            setActiveSection(item.id);
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (id: string) => {
    setIsOpen(false);
    const el = document.getElementById(id);
    if (el) {
      const offset = 80; // navbar height
      const bodyRect = document.body.getBoundingClientRect().top;
      const elementRect = el.getBoundingClientRect().top;
      const elementPosition = elementRect - bodyRect;
      const offsetPosition = elementPosition - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
    }
  };

  return (
    <>
      <nav 
        id="top-navbar"
        className={`fixed top-0 w-full z-40 transition-all duration-300 ease-in-out border-b ${
          isScrolled 
            ? 'bg-white/80 backdrop-blur-xl border-white/40 shadow-[0_10px_30px_rgba(139,92,246,0.06)] py-4' 
            : 'bg-white/40 backdrop-blur-md border-transparent py-6'
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 md:px-8 flex justify-between items-center">
          <a 
            id="nav-logo"
            href="#home" 
            onClick={(e) => {
              e.preventDefault();
              scrollToSection('home');
            }}
            className="font-display text-2xl font-bold tracking-tighter text-primary hover:opacity-90 transition-opacity"
          >
            M. KABILAN
          </a>

          {/* Desktop Nav Items */}
          <div className="hidden md:flex items-center gap-8">
            {navItems.map((item) => (
              <a
                id={`nav-link-${item.id}`}
                key={item.id}
                href={`#${item.id}`}
                onClick={(e) => {
                  e.preventDefault();
                  scrollToSection(item.id);
                }}
                className={`font-sans text-sm font-semibold pb-1 transition-all border-b-2 ${
                  activeSection === item.id
                    ? 'text-primary border-primary'
                    : 'text-on-surface-variant/80 hover:text-primary border-transparent'
                }`}
              >
                {item.label}
              </a>
            ))}
          </div>

          {/* Action Button */}
          <button
            id="nav-resume-btn"
            onClick={onOpenResume}
            className="hidden md:flex items-center gap-2 px-6 py-2.5 bg-accent-gradient text-white rounded-full font-semibold text-sm hover:scale-[1.02] hover:shadow-[0_10px_20px_rgba(107,56,212,0.2)] active:scale-[0.98] transition-all duration-300"
          >
            Download Resume
            <Download size={15} />
          </button>

          {/* Mobile Menu Button */}
          <button 
            id="nav-mobile-toggle"
            onClick={() => setIsOpen(!isOpen)} 
            className="md:hidden text-primary p-2 hover:bg-primary/5 rounded-lg transition-colors"
          >
            {isOpen ? <X size={28} /> : <Menu size={28} />}
          </button>
        </div>

        {/* Mobile Navigation Panel */}
        <AnimatePresence>
          {isOpen && (
            <motion.div
              id="mobile-nav-menu"
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.3, ease: 'easeInOut' }}
              className="md:hidden bg-white/95 backdrop-blur-2xl border-t border-white/50 overflow-hidden"
            >
              <div className="px-6 py-6 flex flex-col gap-4">
                {navItems.map((item) => (
                  <a
                    id={`mobile-nav-link-${item.id}`}
                    key={item.id}
                    href={`#${item.id}`}
                    onClick={(e) => {
                      e.preventDefault();
                      scrollToSection(item.id);
                    }}
                    className={`font-sans text-base font-semibold py-2 px-3 rounded-lg transition-colors ${
                      activeSection === item.id
                        ? 'text-primary bg-primary/5'
                        : 'text-on-surface-variant hover:text-primary hover:bg-primary/5'
                    }`}
                  >
                    {item.label}
                  </a>
                ))}
                <button
                  id="mobile-resume-btn"
                  onClick={() => {
                    setIsOpen(false);
                    onOpenResume();
                  }}
                  className="w-full mt-2 flex items-center justify-center gap-2 px-6 py-3 bg-accent-gradient text-white rounded-xl font-semibold text-sm shadow-md"
                >
                  Download Resume
                  <Download size={16} />
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>
    </>
  );
}
