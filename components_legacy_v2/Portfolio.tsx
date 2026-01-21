import React from 'react';
import { SectionId } from '../types';
import { ArrowUpRight } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { TRANSLATIONS } from '../constants';

const Portfolio: React.FC = () => {
  const { language } = useLanguage();
  const t = TRANSLATIONS[language].projects;

  return (
    <section id={SectionId.PORTFOLIO} className="py-32 bg-white relative z-10">
      <div className="max-w-[1400px] mx-auto px-6 lg:px-12">
        <div className="mb-24 text-center">
          <span className="text-primary font-bold tracking-[0.2em] text-xs uppercase mb-4 block reveal-fade">{t.header}</span>
          <div className="reveal-text-wrapper flex justify-center">
            <h2 className="text-primary font-serif text-5xl md:text-6xl reveal-text">
              {t.title}
            </h2>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-16 lg:gap-24">
          {t.items.map((project, index) => (
            <div
              key={project.id}
              className={`group flex flex-col ${index % 2 !== 0 ? 'md:mt-24' : ''}`} // Staggered grid layout
            >
              {/* Image Container with Reveal Effect */}
              <div className="reveal-image-wrapper relative aspect-[4/3] bg-gray-100 mb-8 shadow-luxury overflow-hidden cursor-none">
                <div className="absolute inset-0 bg-primary/20 opacity-0 group-hover:opacity-100 transition-opacity duration-700 z-10"></div>

                {/* Image Scale Animation Class applied here via intersection observer */}
                <img
                  src={project.imageUrl}
                  alt={project.title}
                  className="reveal-image w-full h-full object-cover"
                />

                {/* Floating "View" Cursor follower within container */}
                <div className="absolute inset-0 flex items-center justify-center z-20 opacity-0 group-hover:opacity-100 transition-opacity duration-500 transform translate-y-4 group-hover:translate-y-0">
                  <div className="bg-white/90 backdrop-blur-md text-primary px-6 py-3 uppercase tracking-widest text-xs font-bold shadow-2xl flex items-center gap-2">
                    {t.viewProject} <ArrowUpRight size={14} />
                  </div>
                </div>
              </div>

              {/* Text Content */}
              <div className="reveal-fade stagger-1">
                <div className="flex items-center gap-4 mb-3">
                  <span className="text-accent text-xs uppercase tracking-widest font-bold">{project.category}</span>
                  <div className="h-[1px] w-12 bg-gray-200"></div>
                </div>
                <h3 className="text-3xl font-serif text-primary mb-3 group-hover:text-accent transition-colors duration-500">
                  {project.title}
                </h3>
                <p className="text-gray-500 font-light mb-4 line-clamp-2 leading-relaxed">
                  {project.description}
                </p>
                <div className="text-primary/60 text-sm font-medium">
                  {project.location}
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-32 text-center reveal-fade">
          <button className="relative px-8 py-3 overflow-hidden group">
            <span className="relative z-10 text-primary uppercase tracking-widest text-xs font-bold group-hover:text-accent transition-colors">{t.viewAll}</span>
            <span className="absolute bottom-0 left-0 w-full h-[1px] bg-primary group-hover:bg-accent transition-colors"></span>
          </button>
        </div>
      </div>
    </section>
  );
};

export default Portfolio;