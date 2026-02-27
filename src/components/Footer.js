import React from 'react';
import { motion } from 'framer-motion';

const Footer = () => {
  return (
    <footer className="py-12 px-4 border-t border-white/10">
      <div className="max-w-6xl mx-auto text-center">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          <p className="text-2xl font-bold mb-4">Rikansaa Developer</p>
          <p className="text-white/40 mb-6">Creating digital experiences with passion</p>
          
          <div className="flex justify-center gap-4 mb-8">
            <a href="#" className="text-white/40 hover:text-white transition-colors">
              <i className="fab fa-github text-xl"></i>
            </a>
            <a href="#" className="text-white/40 hover:text-white transition-colors">
              <i className="fab fa-linkedin-in text-xl"></i>
            </a>
            <a href="#" className="text-white/40 hover:text-white transition-colors">
              <i className="fab fa-twitter text-xl"></i>
            </a>
            <a href="#" className="text-white/40 hover:text-white transition-colors">
              <i className="fab fa-instagram text-xl"></i>
            </a>
          </div>
          
          <p className="text-sm text-white/20">
            © {new Date().getFullYear()} Rikansaa Developer. All rights reserved.
          </p>
        </motion.div>
      </div>
    </footer>
  );
};

export default Footer;