import React from 'react';
import { Trophy, Medal, CheckCircle2 } from 'lucide-react';
import { motion } from 'motion/react';
import { ACHIEVEMENTS_DATA } from '../data';

export default function Achievements() {
  const iconMap: Record<string, React.ComponentType<{ className?: string; size?: number }>> = {
    trophy: Trophy,
    medal: Medal,
    verified: CheckCircle2
  };

  return (
    <section id="achievements" className="py-24 bg-background">
      <div className="max-w-7xl mx-auto px-6 md:px-8">
        
        {/* Header */}
        <div id="achievements-header" className="mb-16 text-center">
          <motion.h2 
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            className="font-display text-4xl md:text-5xl font-extrabold text-on-background"
          >
            Honors &amp; <span className="text-gradient">Certifications</span>
          </motion.h2>
        </div>

        {/* Achievements Grid */}
        <div id="achievements-grid" className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {ACHIEVEMENTS_DATA.map((achievement, idx) => {
            const Icon = iconMap[achievement.iconName] || Trophy;

            return (
              <motion.div
                id={`achievement-card-${idx}`}
                key={achievement.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-100px' }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                className="glass-card rounded-2xl p-6 md:p-8 flex items-start gap-4 hover:scale-[1.02] transition-transform duration-300 shadow-sm"
              >
                {/* Icon Container */}
                <div className="w-12 h-12 rounded-full bg-white border border-primary/20 flex items-center justify-center shrink-0 text-primary shadow-inner">
                  <Icon size={24} />
                </div>

                {/* Text Content */}
                <div>
                  <h4 id={`achievement-title-${idx}`} className="font-display text-lg md:text-xl font-bold text-on-background">
                    {achievement.title}
                  </h4>
                  <p id={`achievement-desc-${idx}`} className="font-sans text-sm text-on-surface-variant mt-2 leading-relaxed">
                    {achievement.description}
                  </p>
                </div>
              </motion.div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
