import React, { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';
import { SectionId } from '../types';
import { COMPANY_NAME, TRANSLATIONS } from '../constants';
import LanguageSwitcher from './LanguageSwitcher';
import { useLanguage } from '../context/LanguageContext';

const Navigation: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (id: SectionId) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
      setIsOpen(false);
    }
  };

  const { language } = useLanguage();
  const t = TRANSLATIONS[language].nav;

  const navItems = [
    { id: SectionId.HOME, label: t.home },
    { id: SectionId.SERVICES, label: t.services },
    { id: SectionId.PORTFOLIO, label: t.portfolio },
    { id: SectionId.ABOUT, label: t.about },
    { id: SectionId.CONTACT, label: t.contact },
  ];

  return (
    <nav
      className={`fixed top-0 w-full z-50 transition-all duration-500 ease-in-out ${isScrolled
        ? 'bg-secondary/95 backdrop-blur-md py-6'
        : 'bg-transparent py-8'
        }`}
    >
      <div className="max-w-[1400px] mx-auto px-6 lg:px-12">
        <div className="flex justify-between items-center">
          {/* Logo Section */}
          <div
            className="flex-shrink-0 flex items-center cursor-pointer"
            onClick={() => scrollToSection(SectionId.HOME)}
          >
            <img
              src="/logo.png"
              alt={COMPANY_NAME}
              className="h-28 w-auto object-contain"
            />
          </div>

          <div className="hidden md:flex items-center space-x-12">
            {navItems.map((item) => (
              <button
                key={item.id}
                onClick={() => scrollToSection(item.id)}
                className="text-sm uppercase tracking-widest font-medium text-white/80 hover:text-white transition-colors duration-300 relative group"
              >
                {item.label}
                <span className="absolute -bottom-2 left-0 w-0 h-[1px] bg-white transition-all duration-300 group-hover:w-full"></span>
              </button>
            ))}

            {/* CTA Button in Nav */}
            <button
              onClick={() => scrollToSection(SectionId.CONTACT)}
              className="ml-4 px-6 py-3 border border-white/30 text-white text-xs uppercase tracking-widest hover:bg-white hover:text-primary transition-all duration-300"
            >
              {t.inquire}
            </button>

            <div className="ml-4">
              <LanguageSwitcher />
            </div>
          </div>

          <div className="md:hidden flex items-center">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="text-white focus:outline-none"
            >
              {isOpen ? <X size={28} /> : <Menu size={28} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      <div
        className={`fixed inset-0 bg-secondary z-40 transition-transform duration-500 md:hidden flex flex-col justify-center items-center space-y-8 ${isOpen ? 'translate-x-0' : 'translate-x-full'
          }`}
      >
        <button
          onClick={() => setIsOpen(false)}
          className="absolute top-8 right-8 text-white/60 hover:text-white"
        >
          <X size={32} />
        </button>
        {navItems.map((item) => (
          <button
            key={item.id}
            onClick={() => scrollToSection(item.id)}
            className="text-3xl font-serif text-white hover:text-accent transition-colors"
          >
            {item.label}
          </button>
        ))}
        <div className="mt-8">
          <LanguageSwitcher />
        </div>
      </div>
    </nav>
  );
};

export default Navigation;