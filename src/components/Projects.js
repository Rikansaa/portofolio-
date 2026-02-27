import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import axios from 'axios';

const Projects = () => {
  const [projects, setProjects] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchProjects = async () => {
      try {
        const response = await axios.get('https://api.github.com/users/Rikansaa/repos');
        const repos = response.data.slice(0, 6).map(repo => ({
          id: repo.id,
          name: repo.name,
          description: repo.description || 'No description available',
          url: repo.html_url,
          stars: repo.stargazers_count,
          forks: repo.forks_count,
          language: repo.language || 'Unknown'
        }));
        setProjects(repos);
      } catch (error) {
        console.error('Error fetching projects:', error);
        setProjects([
          { id: 1, name: 'Project 1', description: 'Sample project 1', language: 'JavaScript', stars: 10, forks: 5 },
          { id: 2, name: 'Project 2', description: 'Sample project 2', language: 'TypeScript', stars: 15, forks: 8 },
          { id: 3, name: 'Project 3', description: 'Sample project 3', language: 'Python', stars: 20, forks: 12 },
        ]);
      } finally {
        setLoading(false);
      }
    };

    fetchProjects();
  }, []);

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
          PROJECTS
        </motion.h2>

        {loading ? (
          <div className="text-center py-20">
            <div className="inline-block w-12 h-12 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
          </div>
        ) : (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {projects.map((project, index) => (
              <motion.a
                key={project.id}
                href={project.url}
                target="_blank"
                rel="noopener noreferrer"
                className="group relative block"
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                viewport={{ once: true }}
                whileHover={{ scale: 1.02 }}
              >
                <div className="absolute inset-0 bg-white/5 rounded-2xl blur-xl group-hover:blur-2xl transition-all"></div>
                <div className="relative bg-black/50 backdrop-blur-sm p-6 rounded-2xl border border-white/10 group-hover:border-white/30 transition-all h-full flex flex-col">
                  <h3 className="text-xl font-bold mb-2 group-hover:text-white">{project.name}</h3>
                  <p className="text-white/60 text-sm mb-4 flex-1">{project.description}</p>
                  
                  <div className="flex items-center gap-4 text-sm">
                    <span className="px-3 py-1 bg-white/10 rounded-full">{project.language}</span>
                    <span className="flex items-center gap-1">
                      <span className="text-yellow-500">★</span> {project.stars}
                    </span>
                    <span className="flex items-center gap-1">
                      <span className="text-blue-500">⑂</span> {project.forks}
                    </span>
                  </div>
                  
                  <div className="absolute top-4 right-4 opacity-0 group-hover:opacity-100 transition-opacity">
                    <span className="text-white/40 text-xl">→</span>
                  </div>
                </div>
              </motion.a>
            ))}
          </div>
        )}
      </div>
    </section>
  );
};

export default Projects;