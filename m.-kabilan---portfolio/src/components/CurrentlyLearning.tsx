import { BookOpen } from 'lucide-react';
import { motion } from 'motion/react';
import { TIMELINE_DATA } from '../data';

export default function CurrentlyLearning() {
  return (
    <section id="experience" className="py-24 bg-background">
      <div className="max-w-4xl mx-auto px-6 md:px-8 relative">
        
        {/* Header */}
        <div id="learning-header" className="mb-16 text-center">
          <motion.h2 
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            className="font-display text-4xl md:text-5xl font-extrabold text-on-background"
          >
            Currently <span className="text-gradient">Learning</span>
          </motion.h2>
        </div>

        {/* Timeline Container */}
        <div id="timeline-container" className="relative before:absolute before:inset-y-0 before:left-[16px] md:before:left-1/2 before:w-[2px] before:bg-primary-fixed before:-translate-x-1/2 space-y-12">
          
          {/* Node 1: Spring Boot */}
          <div id="timeline-node-0" className="relative flex flex-col md:flex-row items-start md:items-center justify-between w-full group">
            {/* Glowing Dot */}
            <div className="absolute left-[16px] md:left-1/2 w-4.5 h-4.5 bg-primary rounded-full shadow-[0_0_15px_rgba(107,56,212,0.6)] -translate-x-1/2 z-10 transition-all duration-300 group-hover:scale-125 border-4 border-white" />
            
            {/* Label / Subtitle Block */}
            <div className="md:w-[45%] md:text-right pl-10 md:pl-0 pr-0 md:pr-8 mb-4 md:mb-0">
              <h4 className="font-display text-xl md:text-2xl font-bold text-on-background">
                {TIMELINE_DATA[0].title}
              </h4>
              <p className="font-mono text-xs font-semibold text-primary mt-1 tracking-wide uppercase">
                {TIMELINE_DATA[0].subtitle}
              </p>
            </div>

            {/* Description Card */}
            <div className="md:w-[45%] pl-10 md:pl-8">
              <motion.div 
                initial={{ opacity: 0, x: 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: '-100px' }}
                className="glass-card rounded-2xl p-6 hover:-translate-y-1 transition-all duration-300 shadow-sm"
              >
                <p className="font-sans text-sm md:text-base text-on-surface-variant leading-relaxed">
                  {TIMELINE_DATA[0].description}
                </p>
              </motion.div>
            </div>
          </div>

          {/* Node 2: AI Tools */}
          <div id="timeline-node-1" className="relative flex flex-col md:flex-row-reverse items-start md:items-center justify-between w-full group">
            {/* Glowing Dot */}
            <div className="absolute left-[16px] md:left-1/2 w-4.5 h-4.5 bg-primary rounded-full shadow-[0_0_15px_rgba(107,56,212,0.6)] -translate-x-1/2 z-10 transition-all duration-300 group-hover:scale-125 border-4 border-white" />
            
            {/* Label / Subtitle Block */}
            <div className="md:w-[45%] md:text-left pl-10 md:pl-8 mb-4 md:mb-0">
              <h4 className="font-display text-xl md:text-2xl font-bold text-on-background">
                {TIMELINE_DATA[1].title}
              </h4>
              <p className="font-mono text-xs font-semibold text-primary mt-1 tracking-wide uppercase">
                {TIMELINE_DATA[1].subtitle}
              </p>
            </div>

            {/* Description Card */}
            <div className="md:w-[45%] pl-10 md:pl-0 pr-0 md:pr-8">
              <motion.div 
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: '-100px' }}
                className="glass-card rounded-2xl p-6 hover:-translate-y-1 transition-all duration-300 shadow-sm"
              >
                <p className="font-sans text-sm md:text-base text-on-surface-variant leading-relaxed">
                  {TIMELINE_DATA[1].description}
                </p>
              </motion.div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
