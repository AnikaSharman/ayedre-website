import React from 'react';
import { COMPANY_NAME } from '../constants';

const Footer: React.FC = () => {
  return (
    <footer className="bg-secondary text-white py-20">
      <div className="max-w-[1400px] mx-auto px-6 lg:px-12">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end">
          <div className="mb-12 md:mb-0">
            <span className="text-4xl font-serif font-bold tracking-tight block mb-6">
              {COMPANY_NAME.split(' ')[0]}
            </span>
            <div className="flex flex-col space-y-2 text-white/40 text-sm">
               <a href="#" className="hover:text-white transition-colors">Instagram</a>
               <a href="#" className="hover:text-white transition-colors">LinkedIn</a>
               <a href="#" className="hover:text-white transition-colors">Behance</a>
            </div>
          </div>
          
          <div className="text-right">
             <div className="flex space-x-8 text-xs uppercase tracking-widest text-white/40 mb-8">
                <a href="#" className="hover:text-white transition-colors">Legal</a>
                <a href="#" className="hover:text-white transition-colors">Privacy</a>
                <a href="#" className="hover:text-white transition-colors">Sitemap</a>
             </div>
             <p className="text-white/20 text-xs">
               &copy; {new Date().getFullYear()} {COMPANY_NAME}. All Rights Reserved.
             </p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;