import React from 'react';
import { motion } from 'framer-motion';
import { Briefcase, GraduationCap } from 'lucide-react';

const Timeline = () => {
  const experiences = [
    {
      title: "B.Tech in Computer Science and Engineering",
      subtitle: "VIT-AP University",
      date: "Expected Graduation",
      details: "CGPA: 8.76. Relevant coursework in Data Structures, Algorithms, DBMS, Operating Systems, and Computer Networks.",
      icon: <GraduationCap size={20} />,
      type: "education"
    },
    {
      title: "Aspiring Software Engineer",
      subtitle: "Independent & Academic Projects",
      date: "Present",
      details: "Developing full-stack web applications, honing problem-solving skills, and mastering advanced Java concepts.",
      icon: <Briefcase size={20} />,
      type: "experience"
    }
  ];

  return (
    <section id="experience" className="section" style={{ background: 'var(--bg-secondary)' }}>
      <div className="container">
        <motion.div
           initial={{ opacity: 0, y: 50 }}
           whileInView={{ opacity: 1, y: 0 }}
           viewport={{ once: true, margin: "-100px" }}
           transition={{ duration: 0.5 }}
        >
          <h2 className="heading-secondary">Experience & <span className="text-gradient">Education</span></h2>
          
          <div style={{ maxWidth: '800px', margin: '4rem auto 0 auto', position: 'relative' }}>
            {/* Vertical Line */}
            <div style={{ 
              position: 'absolute', left: '50%', transform: 'translateX(-50%)', 
              width: '2px', height: '100%', background: 'var(--glass-border)',
              zIndex: 0
            }} className="timeline-line" />

            {experiences.map((exp, idx) => (
              <motion.div 
                key={idx}
                initial={{ opacity: 0, x: idx % 2 === 0 ? -50 : 50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: 0.2 }}
                style={{ 
                  display: 'flex', 
                  justifyContent: idx % 2 === 0 ? 'flex-start' : 'flex-end',
                  width: '100%',
                  marginBottom: '3rem',
                  position: 'relative',
                  zIndex: 1
                }}
                className="timeline-item"
              >
                {/* Node */}
                <div style={{
                  position: 'absolute', left: '50%', transform: 'translate(-50%, 0)',
                  width: '40px', height: '40px', borderRadius: '50%',
                  background: exp.type === 'education' ? 'var(--accent-purple)' : 'var(--accent-blue)',
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  boxShadow: '0 0 15px rgba(0,0,0,0.5)', border: '3px solid var(--bg-primary)',
                  color: '#fff', zIndex: 2
                }} className="timeline-node">
                  {exp.icon}
                </div>

                <div className="glass" style={{ width: '45%', padding: '2rem', position: 'relative' }}>
                  <span style={{ 
                    position: 'absolute', top: '-12px', background: 'var(--bg-primary)',
                    padding: '0.2rem 1rem', borderRadius: '20px', fontSize: '0.85rem',
                    color: exp.type === 'education' ? 'var(--accent-purple)' : 'var(--accent-blue)',
                    border: '1px solid var(--glass-border)'
                  }}>
                    {exp.date}
                  </span>
                  <h3 style={{ fontSize: '1.3rem', marginBottom: '0.5rem', marginTop: '0.5rem' }}>{exp.title}</h3>
                  <h4 style={{ fontSize: '1rem', color: 'var(--text-secondary)', marginBottom: '1rem', fontWeight: 500 }}>{exp.subtitle}</h4>
                  <p style={{ fontSize: '0.95rem', color: 'var(--text-secondary)' }}>{exp.details}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>

      <style>{`
        @media (max-width: 768px) {
          .timeline-line { left: 30px !important; }
          .timeline-item { justifyContent: 'flex-end' !important; }
          .timeline-item > div.glass { width: calc(100% - 80px) !important; margin-left: 80px; }
          .timeline-node { left: 30px !important; }
        }
      `}</style>
    </section>
  );
};

export default Timeline;
