import React from 'react';
import { Terminal, Laptop, Server, Database, Bot, Wrench } from 'lucide-react';
import { motion } from 'motion/react';
import { SKILLS_DATA } from '../data';
import { SkillCategory } from '../types';

export default function Skills() {
  const categories: { name: SkillCategory; icon: React.ComponentType<{ className?: string; size?: number }> }[] = [
    { name: 'Programming', icon: Terminal },
    { name: 'Frontend', icon: Laptop },
    { name: 'Backend', icon: Server },
    { name: 'Database', icon: Database },
    { name: 'AI', icon: Bot },
    { name: 'Tools', icon: Wrench }
  ];

  return (
    <section id="skills" className="py-24 bg-surface-container-low/50 border-y border-white">
      <div className="max-w-7xl mx-auto px-6 md:px-8">
        
        {/* Header */}
        <div id="skills-header" className="mb-16 text-center">
          <motion.h2 
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            className="font-display text-4xl md:text-5xl font-extrabold text-on-background"
          >
            Technical <span className="text-gradient">Arsenal</span>
          </motion.h2>
        </div>

        {/* Categories Grid */}
        <div id="skills-grid" className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {categories.map((cat, idx) => {
            const IconComponent = cat.icon;
            // Filter skills that belong to this category
            const filteredSkills = SKILLS_DATA.filter(skill => skill.category === cat.name);

            return (
              <motion.div
                id={`skills-category-${cat.name.toLowerCase()}`}
                key={cat.name}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-100px' }}
                transition={{ duration: 0.5, delay: idx * 0.08 }}
                className="glass-card rounded-2xl p-8 hover:scale-[1.01] transition-all duration-300"
              >
                {/* Category Title Header */}
                <div className="flex items-center gap-3 mb-6 border-b border-outline-variant/30 pb-4 text-primary">
                  <IconComponent size={22} className="shrink-0" />
                  <h3 className="font-display text-xl font-bold text-on-background">
                    {cat.name}
                  </h3>
                </div>

                {/* Skill Tags */}
                <div className="flex flex-wrap gap-2">
                  {filteredSkills.map((skill, sIdx) => (
                    <span
                      id={`skill-pill-${cat.name.toLowerCase()}-${sIdx}`}
                      key={`${skill.name}-${sIdx}`}
                      className="px-4 py-2 bg-white rounded-full text-on-surface font-sans text-sm font-medium shadow-sm border border-white/50 hover:border-primary/20 hover:scale-[1.03] transition-all"
                    >
                      {skill.name}
                    </span>
                  ))}
                </div>
              </motion.div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
