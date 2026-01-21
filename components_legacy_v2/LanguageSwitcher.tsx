import React from 'react';
import { useLanguage } from '../context/LanguageContext';

const LanguageSwitcher: React.FC<{ isScrolled: boolean }> = ({ isScrolled }) => {
    const { language, setLanguage } = useLanguage();

    return (
        <div className="flex items-center space-x-1 bg-black/5 dark:bg-white/5 rounded-full p-1 backdrop-blur-sm border border-white/10">
            <button
                onClick={() => setLanguage('en')}
                className={`px-3 py-1 rounded-full text-xs font-bold transition-all duration-300 ${language === 'en'
                        ? 'bg-secondary text-white shadow-lg'
                        : isScrolled ? 'text-gray-600 hover:text-primary' : 'text-gray-300 hover:text-white'
                    }`}
            >
                EN
            </button>
            <button
                onClick={() => setLanguage('de')}
                className={`px-3 py-1 rounded-full text-xs font-bold transition-all duration-300 ${language === 'de'
                        ? 'bg-secondary text-white shadow-lg'
                        : isScrolled ? 'text-gray-600 hover:text-primary' : 'text-gray-300 hover:text-white'
                    }`}
            >
                DE
            </button>
        </div>
    );
};

export default LanguageSwitcher;
