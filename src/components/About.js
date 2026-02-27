import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';

const About = () => {
  const sectionRef = useRef(null);
  const textRef = useRef(null);
  
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"]
  });
  
  const textOpacity = useTransform(scrollYProgress, [0, 0.3, 0.6, 0.9], [0.2, 1, 1, 1]);
  const scale = useTransform(scrollYProgress, [0, 0.5], [0.8, 1]);

  return (
    <section id="about" ref={sectionRef} className="py-32 px-4 relative">
      <div className="max-w-6xl mx-auto">
        <motion.h2 
          className="text-5xl md:text-7xl font-black mb-16 text-center"
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          ABOUT
        </motion.h2>

        <div className="grid md:grid-cols-2 gap-12 items-center">
          <motion.div 
            className="relative"
            style={{ scale }}
          >
            <div className="aspect-square rounded-2xl overflow-hidden border border-white/20">
              <div className="w-full h-full bg-gradient-to-br from-white/5 to-white/20 backdrop-blur-sm"></div>
            </div>
            <div className="absolute -top-4 -left-4 w-24 h-24 border-t-2 border-l-2 border-white/30"></div>
            <div className="absolute -bottom-4 -right-4 w-24 h-24 border-b-2 border-r-2 border-white/30"></div>
          </motion.div>

          <motion.div 
            ref={textRef}
            className="space-y-6"
            style={{ opacity: textOpacity }}
          >
            <p className="text-lg md:text-xl leading-relaxed">
              <span className="text-4xl font-black text-white/20 mr-2">"</span>
              I'm a passionate web developer with a keen eye for creating unique digital experiences. 
              My journey in tech started with curiosity and evolved into a commitment to build 
              meaningful solutions that blend functionality with aesthetic appeal.
            </p>
            
            <p className="text-lg md:text-xl leading-relaxed">
              Specializing in modern web technologies, I craft responsive and interactive websites 
              that leave lasting impressions. Every project is an opportunity to push boundaries 
              and explore new possibilities in the digital realm.
            </p>

            <motion.div 
              className="flex gap-4 pt-6"
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              viewport={{ once: true }}
            >
              <div className="w-12 h-12 border border-white/30 rounded-full flex items-center justify-center text-xl font-bold">5+</div>
              <div className="flex-1">
                <p className="font-bold">Years Experience</p>
                <p className="text-sm text-white/60">Creating digital masterpieces</p>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default About;