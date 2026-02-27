import React, { useRef, useEffect } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import profilePic from '../assets/profile.jpg';

const Hero = () => {
  const containerRef = useRef(null);
  const textRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"]
  });
  
  const y = useTransform(scrollYProgress, [0, 1], [0, 200]);
  const opacity = useTransform(scrollYProgress, [0, 0.5], [1, 0]);

  useEffect(() => {
    const handleMouseMove = (e) => {
      if (!textRef.current) return;
      const { clientX, clientY } = e;
      const { left, top, width, height } = textRef.current.getBoundingClientRect();
      const x = (clientX - left) / width - 0.5;
      const y = (clientY - top) / height - 0.5;
      textRef.current.style.transform = `translate(${x * 10}px, ${y * 10}px)`;
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  return (
    <section ref={containerRef} className="relative min-h-screen flex items-center justify-center overflow-hidden">
      <motion.div 
        className="absolute inset-0 z-0"
        style={{ y, opacity }}
      >
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-white/5 rounded-full blur-3xl"></div>
        <div className="absolute top-1/3 left-1/4 w-[300px] h-[300px] border border-white/10 rounded-full animate-pulse"></div>
        <div className="absolute bottom-1/3 right-1/4 w-[200px] h-[200px] border border-white/10 rounded-full animate-pulse animation-delay-1000"></div>
      </motion.div>

      <div className="relative z-10 text-center px-4">
        <motion.div
          initial={{ scale: 0, rotate: -180 }}
          animate={{ scale: 1, rotate: 0 }}
          transition={{ duration: 0.8, type: "spring" }}
          className="mb-8 inline-block"
        >
          <div className="w-32 h-32 md:w-40 md:h-40 rounded-full overflow-hidden border-4 border-white shadow-[0_0_30px_rgba(255,255,255,0.3)] animate-float">
            <img src={profilePic} alt="Rikansaa" className="w-full h-full object-cover" />
          </div>
        </motion.div>

        <motion.h1 
          ref={textRef}
          className="text-5xl md:text-7xl font-black mb-4 tracking-tighter"
          initial={{ y: 100, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          <span className="inline-block animate-glitch">Rikansaa</span>{' '}
          <span className="inline-block animate-glitch animation-delay-200">Developer</span>
        </motion.h1>

        <motion.div 
          className="relative overflow-hidden py-4"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.4 }}
        >
          <div className="flex whitespace-nowrap animate-scroll hover:pause">
            <div className="flex space-x-8">
              <span className="text-3xl md:text-5xl font-light text-white/30">✦</span>
              <span className="text-3xl md:text-5xl font-light text-white/30">Rikansaa Web Developer</span>
              <span className="text-3xl md:text-5xl font-light text-white/30">✦</span>
              <span className="text-3xl md:text-5xl font-light text-white/30">Rikansaa Web Developer</span>
            </div>
            <div className="flex space-x-8 ml-8">
              <span className="text-3xl md:text-5xl font-light text-white/30">✦</span>
              <span className="text-3xl md:text-5xl font-light text-white/30">Rikansaa Web Developer</span>
              <span className="text-3xl md:text-5xl font-light text-white/30">✦</span>
              <span className="text-3xl md:text-5xl font-light text-white/30">Rikansaa Web Developer</span>
            </div>
          </div>
        </motion.div>

        <motion.div 
          className="mt-12"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.6 }}
        >
          <a href="#about" className="inline-block px-8 py-3 border border-white/30 hover:bg-white hover:text-black transition-all duration-300 rounded-full text-sm tracking-wider">
            EXPLORE WORK
          </a>
        </motion.div>
      </div>

      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 animate-bounce">
        <div className="w-6 h-10 border-2 border-white/30 rounded-full flex justify-center">
          <div className="w-1 h-2 bg-white/50 rounded-full mt-2 animate-pulse"></div>
        </div>
      </div>
    </section>
  );
};

export default Hero;