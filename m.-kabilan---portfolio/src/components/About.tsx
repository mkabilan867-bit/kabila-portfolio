import { GraduationCap, Award, Heart, Terminal, Brain, Cpu, Puzzle } from 'lucide-react';
import { motion } from 'motion/react';

export default function About() {
  const passions = [
    { label: 'Software Dev', icon: Terminal },
    { label: 'Artificial Intelligence', icon: Brain },
    { label: 'Robotics', icon: Cpu },
    { label: 'Problem Solving', icon: Puzzle }
  ];

  const cardVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: 'easeOut' } }
  };

  return (
    <section id="about" className="py-24 relative overflow-hidden bg-background">
      <div className="max-w-7xl mx-auto px-6 md:px-8 relative z-10">
        
        {/* Section Header */}
        <div id="about-header" className="mb-16 text-center">
          <motion.h2 
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            className="font-display text-4xl md:text-5xl font-extrabold text-on-background"
          >
            About <span className="text-gradient">Me</span>
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ delay: 0.1 }}
            className="font-sans text-base md:text-lg text-on-surface-variant mt-4 max-w-2xl mx-auto"
          >
            A brief look into my academic journey and core passions.
          </motion.p>
        </div>

        {/* Content Grid */}
        <div id="about-grid" className="grid grid-cols-1 md:grid-cols-3 gap-8">
          
          {/* Education Card */}
          <motion.div
            id="about-card-education"
            variants={cardVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-100px' }}
            className="glass-card rounded-2xl p-8 md:col-span-2 hover:-translate-y-1.5 transition-all duration-300 flex flex-col justify-between"
          >
            <div>
              <div className="w-14 h-14 rounded-full bg-primary/10 flex items-center justify-center mb-6 text-primary">
                <GraduationCap size={28} />
              </div>
              <h3 className="font-display text-2xl font-bold text-on-background mb-3">Education</h3>
              <p className="font-sans text-lg text-on-surface-variant font-medium">
                B.E. Computer Science Engineering (AI &amp; ML)
              </p>
            </div>
            <p className="font-sans text-sm text-primary font-bold mt-4 tracking-wide uppercase">
              Sethu Institute of Technology
            </p>
          </motion.div>

          {/* Performance Card */}
          <motion.div
            id="about-card-performance"
            variants={cardVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-100px' }}
            transition={{ delay: 0.15 }}
            className="glass-card rounded-2xl p-8 hover:-translate-y-1.5 transition-all duration-300 flex flex-col justify-center items-center text-center"
          >
            <div className="w-14 h-14 rounded-full bg-primary/10 flex items-center justify-center mb-6 text-primary">
              <Award size={28} />
            </div>
            <h3 className="font-display text-lg font-bold text-on-background mb-1">Performance</h3>
            <p className="font-display text-5xl font-extrabold text-gradient mt-2">8.01</p>
            <p className="font-mono text-[10px] text-on-surface-variant tracking-widest uppercase font-semibold mt-3">
              CGPA
            </p>
          </motion.div>

          {/* Passions Card */}
          <motion.div
            id="about-card-passions"
            variants={cardVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-100px' }}
            transition={{ delay: 0.2 }}
            className="glass-card rounded-2xl p-8 md:col-span-3 hover:-translate-y-1.5 transition-all duration-300"
          >
            <h3 className="font-display text-2xl font-bold text-on-background mb-8 flex items-center gap-3">
              <Heart className="text-primary fill-primary" size={24} />
              Core Passions
            </h3>
            
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {passions.map((passion, i) => {
                const Icon = passion.icon;
                return (
                  <div 
                    id={`about-passion-${i}`}
                    key={passion.label}
                    className="flex flex-col items-center p-6 bg-white/40 rounded-xl border border-white/50 hover:bg-white/60 hover:scale-[1.03] transition-all duration-300 shadow-sm"
                  >
                    <Icon className="text-primary mb-3 shrink-0" size={32} />
                    <span className="font-sans text-xs font-semibold text-on-surface text-center">
                      {passion.label}
                    </span>
                  </div>
                );
              })}
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
