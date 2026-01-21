import React, { useEffect, useState } from 'react';
import { SectionId } from '../types';
import { TAGLINE } from '../constants';
import { ArrowRight } from 'lucide-react';

const Hero: React.FC = () => {
  const [scrollY, setScrollY] = useState(0);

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
          className="absolute inset-0 bg-cover bg-center bg-no-repeat"
          style={{ 
            backgroundImage: "url('https://images.unsplash.com/photo-1512917774080-9991f1c4c750?q=80&w=2940&auto=format&fit=crop')",
            transform: `translateY(${scrollY * 0.5}px) scale(1.1)`, // Moves slower than scroll
            willChange: 'transform'
          }}
        ></div>
        {/* Deep Midnight Overlay */}
        <div className="absolute inset-0 bg-primary/60 mix-blend-multiply"></div>
        <div className="absolute inset-0 bg-gradient-to-t from-primary/90 via-transparent to-transparent"></div>
      </div>

      {/* Content */}
      <div className="relative z-10 max-w-[1400px] mx-auto px-6 lg:px-12 text-center text-white w-full">
        <div className="flex flex-col items-center">
            
            {/* Split Text Reveal for Heading */}
            <h1 className="text-5xl sm:text-7xl md:text-8xl font-serif font-medium mb-8 leading-[1.1] tracking-tight">
              <span className="reveal-text-wrapper block">
                <span className="reveal-text active delay-100">Crafting <span className="italic text-accent">Timeless</span></span>
              </span>
              <span className="reveal-text-wrapper block">
                <span className="reveal-text active delay-200">Environments</span>
              </span>
            </h1>
            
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