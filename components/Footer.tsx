import React from 'react';
import { ArrowRight } from 'lucide-react';
import Logo from './Logo';

const Footer: React.FC = () => {
  return (
    <footer className="bg-[#1c1917] pt-24 pb-12 px-6 text-white border-t border-white/5">
      <div className="max-w-7xl mx-auto">

        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-24">
          <div className="col-span-1 md:col-span-1">
            <a href="#" className="flex flex-col mb-8">
              <Logo variant="hero" className="h-16" />
            </a>
            <p className="text-gray-400 text-sm leading-relaxed mb-6">
              Combining scientific approach with architectural excellence in the heart of Berlin.
            </p>
            <div className="text-sm text-gray-400">
              <p>Kurfürstendamm 194</p>
              <p>10707 Berlin, Germany</p>
            </div>
          </div>

          <div className="space-y-6">
            <h4 className="font-sans text-xs uppercase tracking-widest text-white/40">Expertise</h4>
            <ul className="space-y-3 text-gray-300 font-light text-sm">
              <li><a href="#" className="hover:text-white transition-colors">Architecture</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Engineering</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Interior Design</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Asset Management</a></li>
            </ul>
          </div>

          <div className="space-y-6">
            <h4 className="font-sans text-xs uppercase tracking-widest text-white/40">Company</h4>
            <ul className="space-y-3 text-gray-300 font-light text-sm">
              <li><a href="#" className="hover:text-white transition-colors">Our Mission</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Team</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Careers</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Press</a></li>
            </ul>
          </div>

          <div className="space-y-6">
            <h4 className="font-sans text-xs uppercase tracking-widest text-white/40">Inquiries</h4>
            <div className="flex flex-col gap-4">
              <a href="mailto:info@ayed.com" className="text-xl font-serif text-white hover:opacity-70 transition-opacity">
                info@ayed-re.com
              </a>
              <button className="flex items-center gap-3 text-sm uppercase tracking-widest border-b border-white/20 pb-2 hover:border-white transition-colors w-max">
                Schedule Consultation <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>

        <div className="flex flex-col md:flex-row justify-between items-center pt-8 border-t border-white/10 text-xs text-gray-500 uppercase tracking-widest">
          <p>© 2024 Ayed Real Estate GmbH. All rights reserved.</p>
          <div className="flex gap-8 mt-4 md:mt-0">
            <a href="#" className="hover:text-white transition-colors">Impressum</a>
            <a href="#" className="hover:text-white transition-colors">Privacy</a>
            <a href="#" className="hover:text-white transition-colors">Terms</a>
          </div>
        </div>

      </div>
    </footer>
  );
};

export default Footer;