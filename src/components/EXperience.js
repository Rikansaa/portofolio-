import React from 'react';
import { motion } from 'framer-motion';

const experiences = [
  {
    year: '2024',
    title: 'Senior Developer',
    company: 'Tech Corp',
    description: 'Leading development of innovative web solutions'
  },
  {
    year: '2022',
    title: 'Full Stack Developer',
    company: 'Digital Agency',
    description: 'Built scalable applications for clients worldwide'
  },
  {
    year: '2020',
    title: 'Frontend Developer',
    company: 'Startup Inc',
    description: 'Created responsive and interactive user interfaces'
  },
  {
    year: '2019',
    title: 'Junior Developer',
    company: 'Web Studio',
    description: 'Started journey in web development'
  }
];

const Experience = () => {
  return (
    <section className="py-32 px-4 relative overflow-hidden">
      <div className="max-w-6xl mx-auto">
        <motion.h2 
          className="text-5xl md:text-7xl font-black mb-16 text-center"
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          EXPERIENCE
        </motion.h2>

        <div className="relative">
          <div className="absolute left-8 top-0 bottom-0 w-px bg-white/10"></div>
          
          <div className="space-y-8 pl-16">
            {experiences.map((exp, index) => (
              <motion.div
                key={index}
                className="relative group cursor-pointer"
                initial={{ opacity: 0, x: -50 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
                whileHover={{ scale: 1.02, x: 10 }}
              >
                <div className="absolute -left-16 top-1/2 -translate-y-1/2 w-4 h-4 bg-white rounded-full group-hover:scale-150 transition-transform"></div>
                
                <motion.div 
                  className="bg-white/5 backdrop-blur-sm p-6 rounded-2xl border border-white/10 group-hover:border-white/30 transition-colors"
                  whileHover={{ boxShadow: "0 0 30px rgba(255,255,255,0.1)" }}
                >
                  <div className="flex flex-wrap gap-4 items-start justify-between mb-4">
                    <div>
                      <h3 className="text-2xl font-bold group-hover:text-white transition-colors">{exp.title}</h3>
                      <p className="text-white/60">{exp.company}</p>
                    </div>
                    <span className="text-sm px-3 py-1 border border-white/20 rounded-full">{exp.year}</span>
                  </div>
                  <p className="text-white/70">{exp.description}</p>
                </motion.div>
              </motion.div>
            ))}
          </div>
        </div>

        <motion.div 
          className="mt-16 flex overflow-hidden whitespace-nowrap"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          <div className="flex animate-scroll hover:pause space-x-8">
            <span className="text-2xl font-light text-white/30">✦</span>
            <span className="text-2xl font-light text-white/30">Rikansaa Web Developer</span>
            <span className="text-2xl font-light text-white/30">✦</span>
            <span className="text-2xl font-light text-white/30">Rikansaa Web Developer</span>
            <span className="text-2xl font-light text-white/30">✦</span>
            <span className="text-2xl font-light text-white/30">Rikansaa Web Developer</span>
          </div>
          <div className="flex animate-scroll hover:pause space-x-8 ml-8">
            <span className="text-2xl font-light text-white/30">✦</span>
            <span className="text-2xl font-light text-white/30">Rikansaa Web Developer</span>
            <span className="text-2xl font-light text-white/30">✦</span>
            <span className="text-2xl font-light text-white/30">Rikansaa Web Developer</span>
            <span className="text-2xl font-light text-white/30">✦</span>
            <span className="text-2xl font-light text-white/30">Rikansaa Web Developer</span>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Experience;