import React from 'react';
import { motion } from 'framer-motion';
import { ExternalLink, Github } from 'lucide-react';

const projects = [
  {
    title: "Personal Portfolio Website",
    description: "A highly interactive, visually stunning personal portfolio designed to showcase skills, experience, and projects. Built with a futuristic aesthetic using glassmorphism and modern UI trends.",
    tags: ["React.js", "Framer Motion", "Vanilla CSS", "Vite"],
    liveUrl: "#",
    githubUrl: "#"
  },
  {
    title: "FoodPrep Application",
    description: "Full-stack application featuring a responsive UI and seamless API integrations. End-to-end development, testing, and deployment to manage food preparation and delivery workflows efficiently.",
    tags: ["React.js", "Node.js", "Express.js", "REST APIs"],
    liveUrl: "#",
    githubUrl: "#"
  }
];

const Projects = () => {
  return (
    <section id="projects" className="section">
      <div className="container">
        <motion.div
           initial={{ opacity: 0, y: 50 }}
           whileInView={{ opacity: 1, y: 0 }}
           viewport={{ once: true, margin: "-100px" }}
           transition={{ duration: 0.5 }}
        >
          <h2 className="heading-secondary">Featured <span className="text-gradient">Projects</span></h2>
          <p className="text-subtitle" style={{ margin: '0 auto 3rem auto', textAlign: 'center' }}>
            A selection of my recent works and technical executions.
          </p>

          <div className="grid-cols-2">
            {projects.map((project, idx) => (
              <motion.div 
                key={project.title}
                className="card project-card"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.2 }}
                style={{ display: 'flex', flexDirection: 'column', height: '100%' }}
              >
                <div style={{ 
                  height: '200px', background: 'var(--bg-secondary)', borderRadius: '12px',
                  marginBottom: '1.5rem', display: 'flex', alignItems: 'center', justifyContent: 'center',
                  border: '1px solid var(--glass-border)', position: 'relative', overflow: 'hidden'
                }}>
                  {/* Decorative background for project placeholder */}
                  <div style={{
                    position: 'absolute', width: '100%', height: '100%', 
                    background: 'var(--accent-gradient)', opacity: 0.1
                  }} />
                  <span style={{ fontSize: '3rem', zIndex: 1 }}>🚀</span>
                </div>

                <h3 style={{ fontSize: '1.5rem', marginBottom: '1rem', fontFamily: 'Outfit' }}>
                  {project.title}
                </h3>
                
                <p style={{ color: 'var(--text-secondary)', marginBottom: '1.5rem', flexGrow: 1 }}>
                  {project.description}
                </p>

                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem', marginBottom: '2rem' }}>
                  {project.tags.map(tag => (
                    <span key={tag} style={{ 
                      fontSize: '0.8rem', padding: '0.3rem 0.8rem', 
                      background: 'rgba(255,255,255,0.05)', borderRadius: '50px',
                      color: 'var(--accent-blue)'
                    }}>
                      {tag}
                    </span>
                  ))}
                </div>

                <div style={{ display: 'flex', gap: '1rem', marginTop: 'auto' }}>
                  <a href={project.liveUrl} className="btn btn-primary" style={{ padding: '0.6rem 1.5rem', fontSize: '0.9rem', flex: 1 }}>
                    <ExternalLink size={16} /> Live Demo
                  </a>
                  <a href={project.githubUrl} className="btn btn-outline" style={{ padding: '0.6rem 1.5rem', fontSize: '0.9rem', flex: 1 }}>
                    <Github size={16} /> Source Code
                  </a>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Projects;
