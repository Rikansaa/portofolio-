import React from 'react';
import { motion } from 'framer-motion';

const skills = [
  { name: 'React', level: 90 },
  { name: 'JavaScript', level: 95 },
  { name: 'TypeScript', level: 85 },
  { name: 'Node.js', level: 88 },
  { name: 'Python', level: 80 },
  { name: 'TailwindCSS', level: 92 },
  { name: 'Next.js', level: 87 },
  { name: 'GraphQL', level: 82 },
  { name: 'MongoDB', level: 85 },
  { name: 'PostgreSQL', level: 83 },
];

const Skills = () => {
  return (
    <section className="py-32 px-4 relative">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16 relative">
          <motion.h2 
            className="text-5xl md:text-7xl font-black inline-block relative"
            initial={{ opacity: 0, scale: 0.5 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            SKILLS
            <div className="absolute -bottom-4 left-0 w-full electric-line"></div>
          </motion.h2>
          
          <div className="absolute top-1/2 left-0 w-full h-px bg-gradient-to-r from-transparent via-white/20 to-transparent"></div>
          <div className="absolute top-1/2 right-0 w-32 h-32 border-r-2 border-t-2 border-white/10 rounded-tr-full"></div>
          <div className="absolute top-1/2 left-0 w-32 h-32 border-l-2 border-b-2 border-white/10 rounded-bl-full"></div>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-5 gap-6">
          {skills.map((skill, index) => (
            <motion.div
              key={index}
              className="relative group"
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.05 }}
              viewport={{ once: true }}
              whileHover={{ scale: 1.1, rotate: 5 }}
            >
              <div className="absolute inset-0 bg-white/5 rounded-2xl blur-xl group-hover:blur-2xl transition-all"></div>
              <div className="relative bg-black/50 backdrop-blur-sm p-6 rounded-2xl border border-white/10 group-hover:border-white/30 transition-all">
                <div className="text-center">
                  <div className="text-3xl font-bold mb-2 group-hover:text-white transition-colors">{skill.level}%</div>
                  <div className="text-sm uppercase tracking-wider text-white/60 group-hover:text-white/80">{skill.name}</div>
                </div>
                
                <div className="absolute bottom-2 left-2 right-2 h-1 bg-white/10 rounded-full overflow-hidden">
                  <motion.div 
                    className="h-full bg-white"
                    initial={{ width: 0 }}
                    whileInView={{ width: `${skill.level}%` }}
                    transition={{ duration: 1, delay: index * 0.1 }}
                    viewport={{ once: true }}
                  />
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        <div className="mt-16 relative h-20">
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="w-full h-px bg-gradient-to-r from-transparent via-white/20 to-transparent"></div>
          </div>
          <div className="absolute left-1/2 -translate-x-1/2 top-1/2 -translate-y-1/2 w-12 h-12 border border-white/20 rounded-full flex items-center justify-center">
            <div className="w-2 h-2 bg-white rounded-full animate-pulse"></div>
          </div>
          <div className="absolute left-1/4 top-1/2 w-2 h-2 bg-white/30 rounded-full animate-ping"></div>
          <div className="absolute right-1/4 top-1/2 w-2 h-2 bg-white/30 rounded-full animate-ping animation-delay-300"></div>
        </div>
      </div>
    </section>
  );
};

export default Skills;