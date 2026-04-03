import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Download, ArrowRight } from 'lucide-react';

const Hero = () => {
  const [text, setText] = useState('');
  const fullText = "Full Stack Developer | Java Enthusiast | Problem Solver";
  const [isDeleting, setIsDeleting] = useState(false);
  const [loopNum, setLoopNum] = useState(0);
  const typingSpeed = 100;

  useEffect(() => {
    let ticker = setInterval(() => {
      setText(prev => {
        let updatedText = isDeleting 
          ? fullText.substring(0, prev.length - 1)
          : fullText.substring(0, prev.length + 1);

        if (!isDeleting && updatedText === fullText) {
          setTimeout(() => setIsDeleting(true), 1500);
        } else if (isDeleting && updatedText === '') {
          setIsDeleting(false);
          setLoopNum(loopNum + 1);
        }
        return updatedText;
      });
    }, isDeleting ? typingSpeed / 2 : typingSpeed);

    return () => clearInterval(ticker);
  }, [text, isDeleting, loopNum]);

  return (
    <section id="hero" style={{ 
      minHeight: '100vh', 
      display: 'flex', 
      alignItems: 'center', 
      justifyContent: 'center',
      position: 'relative',
      overflow: 'hidden',
      paddingTop: '80px'
    }}>
      {/* Background gradients */}
      <div style={{
        position: 'absolute', top: '20%', left: '10%', width: '300px', height: '300px',
        background: 'var(--accent-purple)', filter: 'blur(150px)', opacity: 0.3, zIndex: 0, borderRadius: '50%'
      }} />
      <div style={{
        position: 'absolute', bottom: '20%', right: '10%', width: '400px', height: '400px',
        background: 'var(--accent-blue)', filter: 'blur(150px)', opacity: 0.2, zIndex: 0, borderRadius: '50%'
      }} />

      <div className="container" style={{ position: 'relative', zIndex: 1, textAlign: 'center' }}>
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <span style={{ 
            display: 'inline-block', padding: '0.5rem 1rem', borderRadius: '50px',
            background: 'var(--glass-bg)', border: '1px solid var(--glass-border)',
            marginBottom: '1.5rem', fontWeight: 500, color: 'var(--accent-blue)'
          }}>
            👋 Welcome to my portfolio
          </span>
          <h1 className="heading-primary" style={{ marginBottom: '1rem' }}>
            Hi, I'm <span className="text-gradient">Shaik Muzammil</span>
          </h1>
          <h2 style={{ 
            fontSize: 'clamp(1.2rem, 3vw, 2rem)', 
            fontWeight: 400, 
            color: 'var(--text-secondary)',
            marginBottom: '2rem',
            minHeight: '40px'
          }}>
            {text}<span style={{ borderRight: '2px solid var(--accent-blue)', animation: 'blink 1s infinite' }}>&nbsp;</span>
          </h2>
          <p className="text-subtitle" style={{ margin: '0 auto 3rem auto' }}>
            Aspiring Software Engineer passionate about building scalable applications and solving real-world problems.
          </p>

          <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center', flexWrap: 'wrap' }}>
            <a href="#projects" className="btn btn-primary">
              View Work <ArrowRight size={18} />
            </a>
            <a href="#" className="btn btn-outline" download>
              Download Resume <Download size={18} />
            </a>
          </div>
        </motion.div>
      </div>

      <style>{`
        @keyframes blink {
          50% { border-color: transparent }
        }
      `}</style>
    </section>
  );
};

export default Hero;
