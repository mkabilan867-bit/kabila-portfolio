import { useState } from 'react';
import { ArrowUpRight, Code, Wrench, Database, Eye, X } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { PROJECTS_DATA } from '../data';
import { Project } from '../types';

export default function Projects() {
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  // Additional details to make the app incredibly interactive and rich
  const projectDetailsMap: Record<string, { modules: string[]; stack: string[]; challenges: string }> = {
    'Tourism Web App': {
      modules: ['Destination Catalog Explorer', 'Interactive Trip Booking Flow', 'Personalized Itinerary Manager', 'Admin Statistics Panel'],
      stack: ['Java EE', 'Servlets & JSP', 'JDBC', 'MySQL Relational DB', 'Tailwind CSS'],
      challenges: 'Optimized complex SQL join queries and implemented a connection pool mechanism which reduced page loading times by 40% under high concurrent traffic simulation.'
    },
    'Personal Portfolio': {
      modules: ['Dynamic WebGL Fluid background', 'Responsive Floating Navigation', 'Print-optimized Resume overlay', 'Modular state system'],
      stack: ['React 19', 'Tailwind CSS v4', 'TypeScript', 'Motion', 'WebGL Shaders'],
      challenges: 'Successfully integrated custom GLSL fragment shaders in React with robust canvas context teardowns and optimized resize handling via ResizeObserver.'
    },
    'Robotic Arm': {
      modules: ['Inverse Kinematics Calculator', 'Physical Joint Servo controller', 'Manual Overrides Joystick mapping', 'Sequence Recorder'],
      stack: ['Arduino IDE', 'C++', 'Servo Drivers', '3D Printed Mechanics'],
      challenges: 'Implemented an embedded inverse-kinematics calculation engine running efficiently within the strictly constrained memory space of an Arduino microchip.'
    }
  };

  return (
    <section id="projects" className="py-24 bg-surface-container-low/50 border-y border-white">
      <div className="max-w-7xl mx-auto px-6 md:px-8">
        
        {/* Header */}
        <div id="projects-header" className="mb-16 text-center">
          <motion.h2 
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            className="font-display text-4xl md:text-5xl font-extrabold text-on-background"
          >
            Featured <span className="text-gradient">Projects</span>
          </motion.h2>
        </div>

        {/* Projects Grid */}
        <div id="projects-grid" className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {PROJECTS_DATA.map((project, idx) => (
            <motion.div
              id={`project-card-${idx}`}
              key={project.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-100px' }}
              transition={{ duration: 0.6, delay: idx * 0.1 }}
              className="glass-card rounded-2xl overflow-hidden group hover:-translate-y-2.5 transition-all duration-500 hover:shadow-[0_20px_50px_rgba(107,56,212,0.12)] flex flex-col cursor-pointer"
              onClick={() => setSelectedProject(project)}
            >
              {/* Image Container */}
              <div className="relative h-52 overflow-hidden bg-surface-variant">
                <img 
                  id={`project-img-${idx}`}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" 
                  src={project.imageUrl} 
                  alt={project.title}
                  referrerPolicy="no-referrer"
                />
                {/* Overlay hover effect */}
                <div className="absolute inset-0 bg-primary/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center backdrop-blur-xs">
                  <div className="bg-white/90 px-4 py-2 rounded-full flex items-center gap-2 shadow-md">
                    <Eye size={16} className="text-primary" />
                    <span className="text-xs font-bold text-on-background">Explore Details</span>
                  </div>
                </div>
              </div>

              {/* Text Description */}
              <div className="p-8 flex flex-col flex-grow">
                <h3 id={`project-title-${idx}`} className="font-display text-2xl font-bold text-on-background mb-3">
                  {project.title}
                </h3>
                <p id={`project-desc-${idx}`} className="font-sans text-sm md:text-base text-on-surface-variant mb-6 leading-relaxed flex-grow">
                  {project.description}
                </p>

                {/* Footer Tag list & Button */}
                <div className="flex justify-between items-center mt-auto pt-4 border-t border-outline-variant/20">
                  <div className="flex gap-2">
                    {project.tags.map((tag, tIdx) => (
                      <span 
                        key={tIdx} 
                        className="px-3 py-1 bg-primary/10 text-primary rounded-full font-mono text-[11px] font-semibold tracking-wide"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                  
                  <button 
                    id={`project-btn-${idx}`}
                    className="w-10 h-10 rounded-full bg-white border border-outline-variant flex items-center justify-center text-primary group-hover:bg-primary group-hover:text-white group-hover:border-primary transition-all duration-300 shadow-sm"
                    onClick={(e) => {
                      e.stopPropagation();
                      setSelectedProject(project);
                    }}
                  >
                    <ArrowUpRight size={18} />
                  </button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

      </div>

      {/* Interactive Project Detailed Modal */}
      <AnimatePresence>
        {selectedProject && (() => {
          const details = projectDetailsMap[selectedProject.title];
          return (
            <div id="project-detail-overlay" className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/40 backdrop-blur-md overflow-y-auto">
              <div className="absolute inset-0" onClick={() => setSelectedProject(null)}></div>
              
              <motion.div
                id="project-detail-modal"
                initial={{ opacity: 0, scale: 0.95, y: 20 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95, y: 20 }}
                className="relative w-full max-w-2xl bg-white rounded-2xl shadow-2xl overflow-hidden border border-white/50 z-10"
              >
                {/* Image Banner */}
                <div className="relative h-60 bg-surface-variant">
                  <img 
                    id="detail-modal-banner-img"
                    src={selectedProject.imageUrl} 
                    alt={selectedProject.title} 
                    className="w-full h-full object-cover"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                  <button
                    id="detail-modal-close"
                    onClick={() => setSelectedProject(null)}
                    className="absolute top-4 right-4 p-2 bg-black/50 text-white hover:bg-black/70 rounded-full transition-all cursor-pointer"
                  >
                    <X size={18} />
                  </button>
                  <div className="absolute bottom-6 left-6">
                    <h3 id="detail-modal-title" className="font-display text-2xl md:text-3xl font-extrabold text-white">
                      {selectedProject.title}
                    </h3>
                  </div>
                </div>

                {/* Content */}
                <div className="p-8">
                  {/* Summary */}
                  <div className="mb-6">
                    <h4 className="font-display font-bold text-sm uppercase text-primary tracking-wider mb-2">Overview</h4>
                    <p id="detail-modal-overview" className="font-sans text-sm md:text-base text-on-surface-variant leading-relaxed">
                      {selectedProject.description}
                    </p>
                  </div>

                  {details && (
                    <>
                      {/* Tech Stack */}
                      <div className="mb-6">
                        <h4 className="font-display font-bold text-sm uppercase text-primary tracking-wider mb-3 flex items-center gap-2">
                          <Code size={16} /> Technical Stack
                        </h4>
                        <div className="flex flex-wrap gap-1.5">
                          {details.stack.map((item, sIdx) => (
                            <span key={sIdx} className="px-3 py-1 bg-surface-container border border-outline-variant/30 text-secondary rounded-lg font-mono text-xs">
                              {item}
                            </span>
                          ))}
                        </div>
                      </div>

                      {/* Key Modules */}
                      <div className="mb-6">
                        <h4 className="font-display font-bold text-sm uppercase text-primary tracking-wider mb-3 flex items-center gap-2">
                          <Wrench size={16} /> Key Modules
                        </h4>
                        <ul className="grid grid-cols-1 md:grid-cols-2 gap-2 text-xs text-on-surface-variant">
                          {details.modules.map((mod, mIdx) => (
                            <li key={mIdx} className="flex items-center gap-2">
                              <span className="w-1.5 h-1.5 rounded-full bg-primary" />
                              {mod}
                            </li>
                          ))}
                        </ul>
                      </div>

                      {/* Challenges & Solutions */}
                      <div>
                        <h4 className="font-display font-bold text-sm uppercase text-primary tracking-wider mb-2 flex items-center gap-2">
                          <Database size={16} /> Key Engineering Challenges
                        </h4>
                        <p className="font-sans text-xs md:text-sm text-on-surface-variant leading-relaxed bg-primary-container/5 border border-primary/10 p-4 rounded-xl">
                          {details.challenges}
                        </p>
                      </div>
                    </>
                  )}
                </div>
              </motion.div>
            </div>
          );
        })()}
      </AnimatePresence>
    </section>
  );
}
