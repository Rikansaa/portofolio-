import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';

const Spotify = () => {
  const [currentTrack, setCurrentTrack] = useState({
    title: 'Bohemian Rhapsody',
    artist: 'Queen',
    album: 'A Night at the Opera',
    cover: 'https://via.placeholder.com/300',
    progress: 45
  });

  const playlist = [
    { id: 1, title: 'Shape of You', artist: 'Ed Sheeran', duration: '3:54' },
    { id: 2, title: 'Blinding Lights', artist: 'The Weeknd', duration: '3:20' },
    { id: 3, title: 'Dance Monkey', artist: 'Tones and I', duration: '3:35' },
    { id: 4, title: 'Someone Like You', artist: 'Adele', duration: '4:45' },
    { id: 5, title: 'Believer', artist: 'Imagine Dragons', duration: '3:24' },
  ];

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
          PLAYLIST
        </motion.h2>

        <div className="grid md:grid-cols-2 gap-8">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="bg-white/5 backdrop-blur-sm p-6 rounded-2xl border border-white/10"
          >
            <div className="flex gap-4 mb-6">
              <div className="w-24 h-24 bg-gradient-to-br from-white/20 to-white/5 rounded-lg"></div>
              <div className="flex-1">
                <h3 className="text-sm text-white/60">CURRENTLY PLAYING</h3>
                <p className="text-xl font-bold mt-1">{currentTrack.title}</p>
                <p className="text-white/60">{currentTrack.artist}</p>
                <p className="text-sm text-white/40 mt-1">{currentTrack.album}</p>
              </div>
            </div>
            
            <div className="space-y-2">
              <div className="h-1 bg-white/10 rounded-full overflow-hidden">
                <div 
                  className="h-full bg-white transition-all duration-300"
                  style={{ width: `${currentTrack.progress}%` }}
                />
              </div>
              <div className="flex justify-between text-xs text-white/40">
                <span>1:23</span>
                <span>3:45</span>
              </div>
            </div>

            <div className="flex justify-center gap-4 mt-6">
              <button className="w-10 h-10 border border-white/30 rounded-full flex items-center justify-center hover:bg-white hover:text-black transition-all">⏮</button>
              <button className="w-12 h-12 border-2 border-white rounded-full flex items-center justify-center hover:bg-white hover:text-black transition-all">⏸</button>
              <button className="w-10 h-10 border border-white/30 rounded-full flex items-center justify-center hover:bg-white hover:text-black transition-all">⏭</button>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="bg-white/5 backdrop-blur-sm p-6 rounded-2xl border border-white/10"
          >
            <h3 className="text-lg font-bold mb-4">PLAYLIST</h3>
            <div className="space-y-2">
              {playlist.map((track, index) => (
                <motion.div
                  key={track.id}
                  className="flex items-center justify-between p-2 hover:bg-white/5 rounded-lg cursor-pointer group"
                  whileHover={{ x: 5 }}
                >
                  <div className="flex items-center gap-3">
                    <span className="text-white/40 text-sm w-6">{index + 1}</span>
                    <div>
                      <p className="font-medium group-hover:text-white transition-colors">{track.title}</p>
                      <p className="text-xs text-white/40">{track.artist}</p>
                    </div>
                  </div>
                  <span className="text-sm text-white/40">{track.duration}</span>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Spotify;