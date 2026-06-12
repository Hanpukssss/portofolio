import React, { useState, useEffect } from 'react';
import { ArrowRight, FileText, Github, Linkedin } from 'lucide-react';

export default function Hero() {
  const [text, setText] = useState('');
  const [isDeleting, setIsDeleting] = useState(false);
  const [loopNum, setLoopNum] = useState(0);
  const [typingSpeed, setTypingSpeed] = useState(150);

  const words = ["Web Development", "Mobile Development", "Cybersecurity", "IoT Systems"];

  useEffect(() => {
    let timer;
    const handleType = () => {
      const i = loopNum % words.length;
      const fullWord = words[i];

      if (isDeleting) {
        setText(fullWord.substring(0, text.length - 1));
        setTypingSpeed(50);
      } else {
        setText(fullWord.substring(0, text.length + 1));
        setTypingSpeed(100);
      }

      if (!isDeleting && text === fullWord) {
        timer = setTimeout(() => setIsDeleting(true), 2000);
      } else if (isDeleting && text === '') {
        setIsDeleting(false);
        setLoopNum(loopNum + 1);
        setTypingSpeed(500);
      }
    };

    timer = setTimeout(handleType, typingSpeed);
    return () => clearTimeout(timer);
  }, [text, isDeleting, loopNum, typingSpeed]);

  return (
    <section className="section hero-section" id="hero" style={{ position: 'relative' }}>
      <div className="container reveal">
        <span className="tagline" style={{ display: 'inline-flex', alignItems: 'center' }}>
          Informatics Engineering Student •&nbsp;
          <span className="highlight" style={{ minWidth: '150px' }}>{text}</span>
          <span className="typing-cursor"></span>
        </span>
        <h1 className="hero-title">
          Building scalable solutions <span className="highlight">that matter.</span>
        </h1>
        <p className="hero-description">
          I'm Reyhan Yoga Pratama, an Informatics Engineering student at UMM specializing in Web Development, Mobile Development, and Cybersecurity.
        </p>
        <div style={{ display: 'flex', gap: '16px', flexWrap: 'wrap', alignItems: 'center' }}>
          <a href="#works" className="btn-primary">
            Lihat Kerja Saya
            <ArrowRight size={16} />
          </a>
          <a 
            href="/cv-reyhan.pdf" 
            download="CV_Reyhan_Yoga_Pratama.pdf" 
            className="btn-secondary"
          >
            <FileText size={16} />
            Download CV
          </a>
        </div>
        <div style={{ display: 'flex', gap: '16px', marginTop: '24px' }}>
          <a
            href="https://github.com/Hanpukssss"
            target="_blank"
            rel="noopener noreferrer"
            style={{
              color: 'var(--text-secondary)',
              transition: 'color 0.2s, transform 0.2s',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center'
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.color = 'var(--accent)';
              e.currentTarget.style.transform = 'translateY(-2px)';
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.color = 'var(--text-secondary)';
              e.currentTarget.style.transform = 'translateY(0)';
            }}
            aria-label="GitHub"
          >
            <Github size={20} />
          </a>
          <a
            href="https://linkedin.com/in/reyhan-yoga-pratama"
            target="_blank"
            rel="noopener noreferrer"
            style={{
              color: 'var(--text-secondary)',
              transition: 'color 0.2s, transform 0.2s',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center'
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.color = 'var(--accent)';
              e.currentTarget.style.transform = 'translateY(-2px)';
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.color = 'var(--text-secondary)';
              e.currentTarget.style.transform = 'translateY(0)';
            }}
            aria-label="LinkedIn"
          >
            <Linkedin size={20} />
          </a>
        </div>
      </div>

      <div 
        className="scroll-indicator" 
        onClick={() => document.getElementById('works').scrollIntoView({ behavior: 'smooth' })}
      >
        <span>Scroll Down</span>
        <div className="scroll-mouse"></div>
      </div>
    </section>
  );
}
