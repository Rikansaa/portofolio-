import React, { useState, useRef } from 'react';
import { motion } from 'framer-motion';

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: ''
  });
  const [isFlipped, setIsFlipped] = useState(false);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log('Form submitted:', formData);
  };

  return (
    <section className="py-32 px-4 relative">
      <div className="max-w-6xl mx-auto">
        <motion.h2 
          className="text-5xl md:text-7xl font-black mb-16 text-center"
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          CONTACT
        </motion.h2>

        <div className="grid md:grid-cols-2 gap-8 items-start">
          <motion.div
            className="relative perspective-1000"
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <motion.div
              className="relative preserve-3d cursor-pointer"
              animate={{ rotateY: isFlipped ? 180 : 0 }}
              transition={{ duration: 0.6 }}
              style={{ transformStyle: 'preserve-3d' }}
              onClick={() => setIsFlipped(!isFlipped)}
            >
              <div 
                className="backface-hidden w-full aspect-square rounded-2xl overflow-hidden border border-white/20"
                style={{ backfaceVisibility: 'hidden' }}
              >
                <div className="w-full h-full bg-gradient-to-br from-white/10 to-white/30 backdrop-blur-sm p-6 flex flex-col items-center justify-center text-center">
                  <div className="w-24 h-24 rounded-full border-2 border-white/30 mb-4 overflow-hidden">
                    <img src="https://via.placeholder.com/100" alt="Rikansaa" className="w-full h-full object-cover" />
                  </div>
                  <h3 className="text-2xl font-bold mb-2">Rikansaa</h3>
                  <p className="text-white/60 mb-4">Web Developer</p>
                  <div className="flex gap-3">
                    <div className="w-10 h-10 border border-white/30 rounded-full flex items-center justify-center hover:bg-white hover:text-black transition-all">
                      <i className="fab fa-github"></i>
                    </div>
                    <div className="w-10 h-10 border border-white/30 rounded-full flex items-center justify-center hover:bg-white hover:text-black transition-all">
                      <i className="fab fa-linkedin-in"></i>
                    </div>
                    <div className="w-10 h-10 border border-white/30 rounded-full flex items-center justify-center hover:bg-white hover:text-black transition-all">
                      <i className="fab fa-twitter"></i>
                    </div>
                  </div>
                  <p className="text-xs text-white/40 mt-6">click to flip</p>
                </div>
              </div>

              <div 
                className="absolute inset-0 backface-hidden w-full h-full rounded-2xl overflow-hidden border border-white/20"
                style={{ backfaceVisibility: 'hidden', transform: 'rotateY(180deg)' }}
              >
                <div className="w-full h-full bg-gradient-to-br from-white/20 to-white/5 backdrop-blur-sm p-6 flex flex-col items-center justify-center text-center">
                  <h3 className="text-xl font-bold mb-2">Quick Info</h3>
                  <p className="text-white/60 text-sm mb-4">✉️ rikansaa@email.com</p>
                  <p className="text-white/60 text-sm mb-4">📱 +62 123 4567 890</p>
                  <p className="text-white/60 text-sm">📍 Subang, Indonesia</p>
                  <p className="text-xs text-white/40 mt-6">click to flip back</p>
                </div>
              </div>
            </motion.div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="bg-white/5 backdrop-blur-sm p-8 rounded-2xl border border-white/10"
          >
            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <label className="block text-sm font-medium mb-2 text-white/60">Name</label>
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  className="w-full px-4 py-3 bg-black/50 border border-white/10 rounded-lg focus:outline-none focus:border-white/30 transition-colors text-white"
                  required
                />
              </div>

              <div>
                <label className="block text-sm font-medium mb-2 text-white/60">Email</label>
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  className="w-full px-4 py-3 bg-black/50 border border-white/10 rounded-lg focus:outline-none focus:border-white/30 transition-colors text-white"
                  required
                />
              </div>

              <div>
                <label className="block text-sm font-medium mb-2 text-white/60">Message</label>
                <textarea
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  rows="5"
                  className="w-full px-4 py-3 bg-black/50 border border-white/10 rounded-lg focus:outline-none focus:border-white/30 transition-colors text-white resize-none"
                  required
                />
              </div>

              <motion.button
                type="submit"
                className="w-full px-8 py-4 bg-white text-black font-bold rounded-lg hover:bg-white/90 transition-colors"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
              >
                SEND MESSAGE
              </motion.button>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Contact;