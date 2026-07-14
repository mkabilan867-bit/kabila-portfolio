import React from 'react';
import { Sparkles, Download, ArrowRight, Code } from 'lucide-react';
import { motion } from 'motion/react';
import ShaderBackground from './ShaderBackground';

interface HeroProps {
  onOpenResume: () => void;
}

export default function Hero({ onOpenResume }: HeroProps) {
  const scrollToProjects = (e: React.MouseEvent) => {
    e.preventDefault();
    const el = document.getElementById('projects');
    if (el) {
      const offset = 80; // navbar offset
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
    <header id="home" className="relative min-h-screen flex items-center justify-center pt-24 pb-16 overflow-hidden">
      {/* Dynamic Moving WebGL Shader Background */}
      <ShaderBackground />

      {/* Subtle Gradient Overlay for enhanced legibility */}
      <div className="absolute inset-0 bg-gradient-to-b from-white/20 via-transparent to-background -z-10" />

      <div className="max-w-7xl mx-auto px-6 md:px-8 w-full grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
        
        {/* Left Text Content */}
        <motion.div 
          id="hero-content-left"
          initial={{ opacity: 0, x: -30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, ease: 'easeOut' }}
          className="flex flex-col items-start space-y-6 z-10"
        >
          {/* Welcome Badge */}
          <div id="hero-welcome-badge" className="inline-flex items-center gap-2 px-4 py-2 glass-card rounded-full shadow-[0_4px_12px_rgba(107,56,212,0.05)]">
            <Sparkles className="text-primary" size={16} />
            <span className="font-mono text-xs font-semibold uppercase tracking-widest text-primary">
              Welcome
            </span>
          </div>

          {/* Main Title */}
          <h1 id="hero-title" className="font-display text-5xl md:text-6xl lg:text-7xl font-extrabold text-on-background leading-[1.1] tracking-tighter">
            Hi, I'm <br />
            <span className="text-gradient">M. Kabilan</span>
          </h1>

          {/* Specialty Pills */}
          <div id="hero-specialty-pills" className="flex flex-wrap gap-2 pt-2">
            <span className="px-4 py-2 bg-white/60 border border-white/50 backdrop-blur-md rounded-full font-mono text-xs text-secondary font-medium shadow-sm">
              Full Stack Java Developer
            </span>
            <span className="px-4 py-2 bg-white/60 border border-white/50 backdrop-blur-md rounded-full font-mono text-xs text-secondary font-medium shadow-sm">
              AI &amp; ML Engineering Student
            </span>
            <span className="px-4 py-2 bg-white/60 border border-white/50 backdrop-blur-md rounded-full font-mono text-xs text-secondary font-medium shadow-sm">
              Prompt Engineer
            </span>
          </div>

          {/* Intro Description */}
          <p id="hero-description" className="font-sans text-lg md:text-xl text-on-surface-variant max-w-lg leading-relaxed">
            Passionate Full Stack Java Developer with expertise in Java, modern web technologies, AI tools, and prompt engineering. Crafting digital experiences with precision and weightless design.
          </p>

          {/* Call to Actions */}
          <div id="hero-actions" className="flex flex-col sm:flex-row gap-4 mt-4 w-full sm:w-auto">
            <button
              id="hero-resume-btn"
              onClick={onOpenResume}
              className="px-8 py-4 bg-accent-gradient text-white rounded-xl font-semibold text-sm hover:scale-[1.02] hover:shadow-[0_10px_25px_rgba(107,56,212,0.25)] active:scale-[0.98] transition-all duration-300 flex items-center justify-center gap-2 cursor-pointer"
            >
              Download Resume
              <Download size={18} />
            </button>
            
            <a
              id="hero-projects-link"
              href="#projects"
              onClick={scrollToProjects}
              className="px-8 py-4 glass-card text-primary rounded-xl font-semibold text-sm hover:bg-white/90 hover:scale-[1.02] active:scale-[0.98] transition-all duration-300 flex items-center justify-center gap-2"
            >
              View Projects
              <ArrowRight size={18} />
            </a>
          </div>
        </motion.div>

        {/* Right Glass Card Portrait */}
        <motion.div 
          id="hero-content-right"
          initial={{ opacity: 0, x: 30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, ease: 'easeOut', delay: 0.2 }}
          className="relative w-full max-w-[450px] mx-auto lg:mx-0 z-10 group"
        >
          {/* Ambient Glow Behind Card */}
          <div className="absolute inset-0 bg-primary/20 blur-[80px] rounded-full -z-10 animate-pulse" style={{ animationDuration: '6s' }} />
          
          {/* Glass Card Container */}
          <div className="glass-card rounded-2xl p-4 transition-transform duration-700 hover:scale-[1.02] hover:rotate-y-2 hover:rotate-x-2">
            <div className="relative w-full aspect-[4/5] rounded-xl overflow-hidden bg-surface-container-low border border-white/40 shadow-inner">
              <img 
                id="hero-portrait-img"
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" 
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuC15KSyU92GMUHmlwrQ1Ys0NZEPKAxzj5-Bti6mk1KsomRAB5AE4-AJ4ARZg0nU-EpOkHJCUhRTEdTGBCZWV5v6_MmZNIwgP0Mkj8mPA7AyN8V0f9Hm2Zq3AKgjZzc-Uqb5UBYSxK7bXfYNCEZ_mW1O_LPiuabZ9fImfSyFX2GH3Zr7ZsqdwiteSAuMlmUZsIvCjaZExBQhf-PhsYHhVexizNrkbIXU32R9f7GN2p4g2M1DRO2NbCqE" 
                alt="M. Kabilan AI & ML Student Avatar"
                referrerPolicy="no-referrer"
              />
              
              {/* Floating Badges Overlay */}
              <div id="hero-badge-overlay" className="absolute bottom-6 left-6 right-6 flex justify-between items-end">
                <div className="glass-card rounded-xl p-3.5 flex items-center gap-3 animate-bounce shadow-md" style={{ animationDuration: '4s' }}>
                  <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center text-primary">
                    <Code size={20} />
                  </div>
                  <div>
                    <p className="font-display font-bold text-xs text-on-surface">Full Stack</p>
                    <p className="font-mono text-[10px] text-on-surface-variant uppercase font-semibold">Developer</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </motion.div>

      </div>
    </header>
  );
}
