import React from 'react';
import { COMPANY_NAME, TRANSLATIONS } from '../constants';
import { useLanguage } from '../context/LanguageContext';

const Footer: React.FC = () => {
  const { language } = useLanguage();
  const t = TRANSLATIONS[language].footer;

  return (
    <footer className="bg-secondary text-white py-20">
      <div className="max-w-[1400px] mx-auto px-6 lg:px-12">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end">
          <div className="mb-12 md:mb-0">
            <div className="flex flex-col mb-8">
              <img
                src="/logo.png"
                alt={COMPANY_NAME}
                className="h-24 w-auto object-contain mb-4 -ml-4"
              />
            </div>
            <div className="flex flex-col space-y-2 text-white/40 text-sm">
              <a href="#" className="hover:text-white transition-all duration-300">Instagram</a>
              <a href="#" className="hover:text-white transition-all duration-300">LinkedIn</a>
              <a href="#" className="hover:text-white transition-all duration-300">Behance</a>
            </div>
          </div>

          <div className="text-right">
            <div className="flex space-x-8 text-xs uppercase tracking-widest text-white/40 mb-8">
              <a href="#" className="hover:text-white transition-all duration-300">{t.legal}</a>
              <a href="#" className="hover:text-white transition-all duration-300">{t.privacy}</a>
              <a href="#" className="hover:text-white transition-all duration-300">{t.sitemap}</a>
            </div>
            <p className="text-white/20 text-xs">
              &copy; {new Date().getFullYear()} {COMPANY_NAME}. {t.rights}
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;