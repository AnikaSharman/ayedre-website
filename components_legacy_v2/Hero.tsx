import React, { useEffect, useRef } from 'react';
import { SectionId } from '../types';
import { useLanguage } from '../context/LanguageContext';
import { TRANSLATIONS } from '../constants';

const Hero: React.FC = () => {
  const { language } = useLanguage();
  const t = TRANSLATIONS[language].hero;
  const parallaxRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleScroll = () => {
      if (parallaxRef.current) {
        const scrolled = window.scrollY;
        parallaxRef.current.style.transform = `translateY(${scrolled * 0.5}px)`;
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToPortfolio = () => {
    const element = document.getElementById(SectionId.PORTFOLIO);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id={SectionId.HOME} className="relative h-screen w-full overflow-hidden">
      {/* Parallax Background */}
      <div
        ref={parallaxRef}
        className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1600596542815-37a9a2155eb4?q=80&w=2940&auto=format&fit=crop')] bg-cover bg-center"
      >
        <div className="absolute inset-0 bg-black/40" />
      </div>

      {/* Content */}
      <div className="relative z-10 h-full flex items-center justify-center text-center px-4">
        <div className="max-w-4xl mx-auto">
          <span className="text-white/80 text-sm md:text-base uppercase tracking-[0.3em] mb-6 block reveal-fade active">
            {t.est} — {t.type}
          </span>

          <h1 className="text-5xl sm:text-7xl md:text-8xl font-serif font-medium mb-8 leading-[1.1] tracking-tight text-white">
            <span className="reveal-text-wrapper block">
              <span className="reveal-text active delay-100">
                {t.title1} <span className="italic text-accent">{t.title2}</span>
              </span>
            </span>
            <span className="reveal-text-wrapper block">
              <span className="reveal-text active delay-200">
                {t.title3}
              </span>
            </span>
          </h1>

          <p className="text-lg md:text-xl text-white/90 max-w-2xl mx-auto font-light leading-relaxed mb-12 reveal-fade active stagger-3">
            {TRANSLATIONS[language].hero.tagline}
          </p>

          <button
            onClick={scrollToPortfolio}
            className="group relative px-8 py-4 bg-white/10 backdrop-blur-sm border border-white/20 overflow-hidden transition-all duration-300 hover:bg-white hover:text-primary reveal-fade active stagger-4"
          >
            <span className="relative z-10 text-white text-xs tracking-[0.2em] uppercase group-hover:text-primary transition-colors duration-300">
              {t.cta}
            </span>
          </button>
        </div>
      </div>

      {/* Scroll Down Indicator */}
      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 animate-bounce">
        <div className="w-[1px] h-16 bg-white/30 relative overflow-hidden">
          <div className="absolute top-0 left-0 w-full h-1/2 bg-white animate-pulses"></div>
        </div>
      </div>
    </section>
  );
};

export default Hero;