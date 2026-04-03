import React from 'react';
import { motion } from 'framer-motion';
import { Code, MapPin, GraduationCap } from 'lucide-react';

const About = () => {
  return (
    <section id="about" className="section">
      <div className="container">
        <motion.div 
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="heading-secondary">About <span className="text-gradient">Me</span></h2>
          
          <div className="grid-cols-2" style={{ alignItems: 'center' }}>
            <div className="glass" style={{ padding: '3rem', position: 'relative', overflow: 'hidden' }}>
              <div style={{
                position: 'absolute', top: '-50px', right: '-50px', width: '150px', height: '150px',
                background: 'var(--accent-purple)', filter: 'blur(60px)', opacity: 0.5
              }} />
              
              <h3 style={{ fontSize: '1.8rem', marginBottom: '1.5rem', fontFamily: 'Outfit' }}>My Journey</h3>
              <p style={{ color: 'var(--text-secondary)', marginBottom: '1.5rem', fontSize: '1.05rem', lineHeight: 1.8 }}>
                I am a passionate Full-Stack web developer and Java programmer based in Andhra Pradesh, India. 
                Currently pursuing my B.Tech in Computer Science and Engineering at VIT-AP University.
              </p>
              <p style={{ color: 'var(--text-secondary)', marginBottom: '2rem', fontSize: '1.05rem', lineHeight: 1.8 }}>
                I have a strong foundation in core CS subjects like Data Structures & Algorithms, Operating Systems, 
                Computer Networks, and DBMS. I love turning complex problems into simple, beautiful, and intuitive designs.
              </p>
              
              <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                  <div style={{ padding: '0.8rem', background: 'rgba(0, 240, 255, 0.1)', borderRadius: '12px', color: 'var(--accent-blue)' }}>
                    <GraduationCap size={24} />
                  </div>
                  <div>
                    <h4 style={{ fontSize: '1.1rem' }}>VIT-AP University</h4>
                    <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>B.Tech CSE • CGPA: 8.76</p>
                  </div>
                </div>
                
                <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                  <div style={{ padding: '0.8rem', background: 'rgba(138, 43, 226, 0.1)', borderRadius: '12px', color: 'var(--accent-purple)' }}>
                    <MapPin size={24} />
                  </div>
                  <div>
                    <h4 style={{ fontSize: '1.1rem' }}>Location</h4>
                    <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>Andhra Pradesh, India</p>
                  </div>
                </div>
              </div>
            </div>
            
            <div style={{ position: 'relative' }}>
              <div style={{
                position: 'absolute', inset: 0, background: 'var(--accent-gradient)',
                borderRadius: '24px', opacity: 0.2, filter: 'blur(30px)', transform: 'scale(0.9)'
              }} />
              <div className="glass" style={{ 
                height: '500px', borderRadius: '24px', display: 'flex', 
                alignItems: 'center', justifyContent: 'center', padding: '2rem',
                border: '1px solid var(--accent-blue)'
              }}>
                {/* Placeholder for an artistic graphic or 3D element */}
                <div style={{ textAlign: 'center' }}>
                  <Code size={100} color="var(--accent-blue)" style={{ marginBottom: '2rem', opacity: 0.8 }} />
                  <h3 style={{ fontSize: '2rem', fontFamily: 'Outfit', background: 'var(--accent-gradient)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>
                    Building Digital Experiences
                  </h3>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default About;
