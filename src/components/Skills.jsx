import React from 'react';
import { motion } from 'framer-motion';

const skillCategories = [
  {
    title: "Languages",
    skills: ["Java (Strong)", "JavaScript", "C", "C++"],
    color: "var(--accent-blue)"
  },
  {
    title: "Frontend",
    skills: ["HTML", "CSS", "React.js"],
    color: "var(--accent-purple)"
  },
  {
    title: "Backend",
    skills: ["Node.js", "Express.js"],
    color: "#00f0ff"
  },
  {
    title: "Database",
    skills: ["MySQL", "NoSQL"],
    color: "#8a2be2"
  },
  {
    title: "Core Concepts",
    skills: ["Data Structures & Algorithms", "DBMS", "Operating Systems", "Computer Networks"],
    color: "var(--text-primary)"
  }
];

const Skills = () => {
  return (
    <section id="skills" className="section" style={{ background: 'var(--bg-secondary)' }}>
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.5 }}
        >
          <h2 className="heading-secondary" style={{ textAlign: 'center' }}>
            Technical <span className="text-gradient">Arsenal</span>
          </h2>
          
          <div style={{ 
            display: 'flex', flexWrap: 'wrap', gap: '2rem', justifyContent: 'center', marginTop: '3rem'
          }}>
            {skillCategories.map((category, idx) => (
              <motion.div 
                key={category.title}
                className="card"
                style={{ flex: '1 1 300px', maxWidth: '400px' }}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: idx * 0.1 }}
                whileHover={{ y: -10 }}
              >
                <h3 style={{ 
                  fontSize: '1.4rem', marginBottom: '1.5rem', 
                  color: category.color, borderBottom: `1px solid rgba(255,255,255,0.1)`,
                  paddingBottom: '0.8rem'
                }}>
                  {category.title}
                </h3>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.8rem' }}>
                  {category.skills.map(skill => (
                    <span key={skill} style={{
                      padding: '0.5rem 1rem', background: 'var(--glass-bg)',
                      border: '1px solid var(--glass-border)', borderRadius: '8px',
                      fontSize: '0.95rem', fontWeight: 500, transition: 'all 0.3s ease'
                    }} className="skill-tag">
                      {skill}
                    </span>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>

      <style>{`
        .skill-tag:hover {
          background: rgba(0, 240, 255, 0.1) !important;
          border-color: var(--accent-blue) !important;
          transform: scale(1.05);
        }
      `}</style>
    </section>
  );
};

export default Skills;
