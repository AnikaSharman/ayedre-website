import React, { useEffect, useState } from 'react';
import { SectionId } from '../types';
import { TAGLINE } from '../constants';
import { ArrowRight } from 'lucide-react';

const Hero: React.FC = () => {
  const [scrollY, setScrollY] = useState(0);
  const [textIndex, setTextIndex] = useState(0);
  const ROTATING_TEXTS = [
    "BAUVORBEREITUNG",
    "PROJEKTPLANUNG",
    "PROJEKTSTEUERUNG",
    "PROJEKTENTWICKLUNG"
  ];

  useEffect(() => {
    const interval = setInterval(() => {
      setTextIndex((prev) => (prev + 1) % ROTATING_TEXTS.length);
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    const handleScroll = () => {
      setScrollY(window.scrollY);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToProjects = () => {
    document.getElementById(SectionId.PORTFOLIO)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section id={SectionId.HOME} className="relative h-screen flex items-center justify-center overflow-hidden">
      {/* Cinematic Background with Parallax */}
      <div className="absolute inset-0 z-0">
        <div
          className="absolute inset-0 bg-cover bg-center bg-no-repeat transition-transform duration-700 ease-out"
          style={{
            backgroundImage: "url('https://images.unsplash.com/photo-1512917774080-9991f1c4c750?q=80&w=2940&auto=format&fit=crop')", // Fallback, will replace with generated
            transform: `translateY(${scrollY * 0.5}px) scale(1.1)`,
            willChange: 'transform'
          }}
        ></div>
        {/* Deep Midnight Overlay */}
        <div className="absolute inset-0 bg-black/40 mix-blend-multiply"></div>
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-black/20"></div>
      </div>

      {/* Content */}
      <div className="relative z-10 max-w-[1400px] mx-auto px-6 lg:px-12 text-center text-white w-full">
        <div className="flex flex-col items-center">

          {/* Rotating Text Heading */}
          <div className="h-24 md:h-32 mb-6 flex items-center justify-center overflow-hidden">
            <span key={textIndex} className="text-4xl sm:text-6xl md:text-8xl font-serif font-bold tracking-tight animate-fade-in-up uppercase text-white/90">
              {ROTATING_TEXTS[textIndex]}
            </span>
          </div>

          <div className="w-24 h-[1px] bg-accent/60 mb-8 reveal-fade active stagger-2"></div>

          <p className="text-lg md:text-xl text-white/90 max-w-2xl mx-auto font-light leading-relaxed mb-12 reveal-fade active stagger-3">
            {TAGLINE}
          </p>

          <div className="flex flex-col sm:flex-row gap-6 reveal-fade active stagger-4">
            <button
              onClick={scrollToProjects}
              className="px-10 py-4 bg-primary text-white text-sm uppercase tracking-widest hover:bg-white hover:text-primary transition-all duration-500 shadow-xl flex items-center gap-4 group border border-transparent hover:border-white"
            >
              View Portfolio
              <ArrowRight size={16} className="transform group-hover:translate-x-2 transition-transform duration-300" />
            </button>
          </div>
        </div>
      </div>

      {/* Bottom Information Ticker */}
      <div className="absolute bottom-0 left-0 w-full border-t border-white/10 py-6 px-12 hidden md:flex justify-between items-center text-white/60 text-xs tracking-widest uppercase backdrop-blur-sm bg-black/10">
        <div className="reveal-fade active delay-500">Est. 2010</div>
        <div className="reveal-fade active delay-700">International Architecture & Development</div>
        <div className="reveal-fade active delay-900">Berlin — Munich — Dubai</div>
      </div>
    </section>
  );
};

export default Hero;