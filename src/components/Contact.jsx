import React from 'react';
import { motion } from 'framer-motion';
import { Mail, Github, Linkedin, Send } from 'lucide-react';

const Contact = () => {
  return (
    <section id="contact" className="section">
      <div className="container">
        <motion.div
           initial={{ opacity: 0, scale: 0.95 }}
           whileInView={{ opacity: 1, scale: 1 }}
           viewport={{ once: true }}
           transition={{ duration: 0.5 }}
           className="glass"
           style={{ 
             padding: '4rem', paddingBottom: '2rem', borderRadius: '30px', 
             border: '1px solid rgba(138, 43, 226, 0.3)', position: 'relative', overflow: 'hidden'
           }}
        >
          <div style={{
            position: 'absolute', top: 0, right: 0, width: '500px', height: '500px',
            background: 'var(--accent-blue)', filter: 'blur(200px)', opacity: 0.1, zIndex: 0
          }} />

          <div className="grid-cols-2" style={{ position: 'relative', zIndex: 1 }}>
            <div>
              <h2 className="heading-secondary" style={{ textAlign: 'left', marginBottom: '1rem' }}>
                Let's <span className="text-gradient">Connect</span>
              </h2>
              <p className="text-subtitle" style={{ marginBottom: '2rem' }}>
                I'm currently open for new opportunities. Whether you have a question or just want to say hi, I'll try my best to get back to you!
              </p>
              
              <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem', marginBottom: '3rem' }}>
                <a href="mailto:placeholder@email.com" style={{ display: 'flex', alignItems: 'center', gap: '1rem', fontSize: '1.1rem', transition: 'color 0.3s' }} className="contact-link">
                  <span style={{ padding: '0.8rem', background: 'var(--glass-bg)', borderRadius: '50%', color: 'var(--accent-blue)' }}><Mail size={20} /></span>
                  placeholder@email.com
                </a>
                <a href="#" style={{ display: 'flex', alignItems: 'center', gap: '1rem', fontSize: '1.1rem', transition: 'color 0.3s' }} className="contact-link">
                  <span style={{ padding: '0.8rem', background: 'var(--glass-bg)', borderRadius: '50%', color: '#fff' }}><Github size={20} /></span>
                  github.com/shaikmuzammil
                </a>
                <a href="#" style={{ display: 'flex', alignItems: 'center', gap: '1rem', fontSize: '1.1rem', transition: 'color 0.3s' }} className="contact-link">
                  <span style={{ padding: '0.8rem', background: 'var(--glass-bg)', borderRadius: '50%', color: '#0077b5' }}><Linkedin size={20} /></span>
                  linkedin.com/in/shaikmuzammil
                </a>
              </div>
            </div>

            <form style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
              <div>
                <input type="text" placeholder="Your Name" className="form-input" required />
              </div>
              <div>
                <input type="email" placeholder="Your Email" className="form-input" required />
              </div>
              <div>
                <textarea placeholder="Your Message" rows="5" className="form-input" required></textarea>
              </div>
              <button type="submit" className="btn btn-primary" style={{ alignSelf: 'flex-start' }}>
                Send Message <Send size={18} />
              </button>
            </form>
          </div>
          
          <div style={{ textAlign: 'center', marginTop: '4rem', paddingTop: '2rem', borderTop: '1px solid var(--glass-border)', fontSize: '0.9rem', color: 'var(--text-secondary)' }}>
            <p>Designed & Built by Shaik Acchugatla Muzammil &copy; {new Date().getFullYear()}</p>
          </div>
        </motion.div>
      </div>

      <style>{`
        .form-input {
          width: 100%;
          padding: 1rem 1.5rem;
          background: rgba(0,0,0,0.2);
          border: 1px solid var(--glass-border);
          border-radius: 12px;
          color: var(--text-primary);
          font-family: inherit;
          transition: all 0.3s;
          outline: none;
        }
        .form-input:focus {
          border-color: var(--accent-purple);
          background: rgba(0,0,0,0.4);
          box-shadow: 0 0 15px rgba(138, 43, 226, 0.2);
        }
        [data-theme='light'] .form-input {
          background: rgba(255,255,255,0.5);
        }
        [data-theme='light'] .form-input:focus {
          background: rgba(255,255,255,0.9);
        }
        .contact-link:hover {
          color: var(--accent-blue);
          transform: translateX(5px);
        }
      `}</style>
    </section>
  );
};

export default Contact;
