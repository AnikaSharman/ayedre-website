import React from 'react';
import { SectionId } from '../types';
import { ArrowRight } from 'lucide-react';

const Contact: React.FC = () => {
  return (
    <section id={SectionId.CONTACT} className="py-32 bg-primary text-white relative">
      <div className="max-w-[1400px] mx-auto px-6 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-24">

          <div className="reveal">
            <h2 className="font-serif text-5xl md:text-7xl mb-8 leading-none">
              Kontaktieren <br /> Sie uns
            </h2>
            <p className="text-white/60 text-xl font-light max-w-md leading-relaxed mb-16">
              Bereit für Ihr nächstes visionäres Projekt? Kontaktieren Sie unser spezialisiertes Team für eine Beratung.
            </p>

            <div className="space-y-6 text-sm uppercase tracking-widest font-bold">
              <div className="border-b border-white/10 pb-6">
                <span className="block text-accent mb-2 text-xs">Hauptsitz</span>
                Leipziger Platz 15, 10117 Berlin
              </div>
              <div className="border-b border-white/10 pb-6">
                <span className="block text-accent mb-2 text-xs">Anfragen</span>
                info@ayedre.de
              </div>
              <div className="border-b border-white/10 pb-6">
                <span className="block text-accent mb-2 text-xs">Telefon</span>
                +49 30 28619101
              </div>
            </div>
          </div>

          <div className="reveal stagger-1">
            <form className="space-y-8">
              <div className="group">
                <label className="block text-xs uppercase tracking-widest text-white/50 mb-2 group-focus-within:text-accent transition-colors">Name</label>
                <input type="text" className="w-full bg-transparent border-b border-white/20 py-4 text-xl font-serif focus:outline-none focus:border-white transition-colors placeholder-transparent" />
              </div>
              <div className="group">
                <label className="block text-xs uppercase tracking-widest text-white/50 mb-2 group-focus-within:text-accent transition-colors">Email Adresse</label>
                <input type="email" className="w-full bg-transparent border-b border-white/20 py-4 text-xl font-serif focus:outline-none focus:border-white transition-colors placeholder-transparent" />
              </div>
              <div className="group">
                <label className="block text-xs uppercase tracking-widest text-white/50 mb-2 group-focus-within:text-accent transition-colors">Projektdetails</label>
                <textarea rows={3} className="w-full bg-transparent border-b border-white/20 py-4 text-xl font-serif focus:outline-none focus:border-white transition-colors resize-none placeholder-transparent"></textarea>
              </div>

              <button className="mt-8 px-10 py-5 bg-white text-primary text-sm uppercase tracking-widest font-bold hover:bg-accent hover:text-white transition-colors w-full md:w-auto flex justify-between items-center group">
                Anfrage Senden
                <ArrowRight size={18} className="transform group-hover:translate-x-2 transition-transform" />
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;