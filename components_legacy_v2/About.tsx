import React from 'react';
import { SectionId } from '../types';
import { PARTNERS, COMPANY_NAME, TRANSLATIONS } from '../constants';
import { useLanguage } from '../context/LanguageContext';

const About: React.FC = () => {
  const { language } = useLanguage();
  const t = TRANSLATIONS[language].about;

  return (
    <section id={SectionId.ABOUT} className="py-32 bg-surface relative overflow-hidden z-10">
      <div className="max-w-[1400px] mx-auto px-6 lg:px-12">

        {/* Main Content */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">

          <div className="order-2 lg:order-1 relative">
            {/* Image Stack with Reveal */}
            <div className="relative z-10 reveal-image-wrapper shadow-luxury">
              <img
                className="reveal-image w-[85%] h-auto object-cover aspect-[3/4]"
                src="https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?q=80&w=2940&auto=format&fit=crop"
                alt="Corporate Headquarters"
              />
            </div>
            {/* Secondary Image - Absolute position */}
            <div className="absolute top-24 right-0 z-0 w-[60%] opacity-80 reveal-image-wrapper shadow-xl">
              <img
                className="reveal-image w-full h-auto object-cover aspect-square grayscale"
                src="https://images.unsplash.com/photo-1600585154340-be6161a56a0c?q=80&w=2940&auto=format&fit=crop"
                alt="Architectural Detail"
                style={{ transitionDelay: '0.2s' }}
              />
            </div>
          </div>

          <div className="order-1 lg:order-2">
            <span className="text-primary font-bold tracking-[0.2em] text-xs uppercase mb-6 block reveal-fade">{t.header}</span>
            <div className="reveal-text-wrapper mb-10">
              <h2 className="text-primary font-serif text-5xl md:text-6xl leading-[1.1] reveal-text whitespace-pre-line">
                {t.title}
              </h2>
            </div>

            <div className="text-gray-600 text-lg font-light leading-relaxed space-y-6 reveal-fade stagger-1">
              <p>
                {t.intro}
              </p>
              <p className="whitespace-pre-line">
                {t.text}
              </p>
            </div>

            <div className="mt-12 flex gap-12 sm:gap-16 border-t border-gray-200 pt-8 reveal-fade stagger-2">
              <div>
                <span className="block text-4xl font-serif text-primary">€200M+</span>
                <span className="text-xs uppercase tracking-widest text-gray-400 mt-2 block">{t.stats.value}</span>
              </div>
              <div>
                <span className="block text-4xl font-serif text-primary">45</span>
                <span className="text-xs uppercase tracking-widest text-gray-400 mt-2 block">{t.stats.awards}</span>
              </div>
            </div>
          </div>
        </div>

        {/* Partners - Monochromatic */}
        <div className="mt-40 border-t border-gray-200 pt-16 reveal-fade">
          <div className="flex flex-wrap justify-between items-center gap-12 opacity-40 grayscale hover:grayscale-0 transition-all duration-700 hover:opacity-100">
            {PARTNERS.map((partner, idx) => (
              <span key={idx} className="text-xl font-serif font-bold text-primary cursor-default hover:text-accent transition-colors">
                {partner.name}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;