import React from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Partners from './components/Partners';
import FeaturedListings from './components/FeaturedListings';
import Footer from './components/Footer';
import { CONTENT } from './constants';
import { ArrowUpRight } from 'lucide-react';
import { LanguageProvider } from './context/LanguageContext';

const Expertise = () => {
  return (
    <section className="py-32 bg-background border-b border-stone-200">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16">
          {/* Header */}
          <div className="lg:col-span-4">
            <span className="text-textMuted text-xs font-bold uppercase tracking-widest mb-4 block">Our Services</span>
            <h2 className="text-4xl font-serif text-textMain mb-6 leading-tight">Comprehensive Construction & Design Services.</h2>
            <p className="text-textMuted font-light leading-relaxed mb-8">
              Ayed Real Estate is an international company providing comprehensive services in architecture, engineering, planning and interior design. We help modernize the experience of buying and renovating properties with a spirit of collaboration and integrity.
            </p>
            <button className="text-sm font-medium uppercase tracking-widest border-b border-textMain pb-1 hover:opacity-60 transition-opacity">
              View All Services
            </button>
          </div>

          {/* Grid */}
          <div className="lg:col-span-8">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {Object.values(CONTENT.collections).map((collection, idx) => (
                <div
                  key={idx}
                  className="group relative h-80 overflow-hidden cursor-pointer"
                >
                  <img
                    src={collection.image}
                    alt={collection.title}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105 grayscale-[10%] group-hover:grayscale-0"
                  />
                  <div className="absolute inset-0 bg-black/30 group-hover:bg-black/40 transition-colors"></div>

                  <div className="absolute inset-0 p-8 flex flex-col justify-end">
                    <div className="transform translate-y-4 group-hover:translate-y-0 transition-transform duration-500">
                      <h3 className="text-2xl font-serif text-white mb-2">{collection.title}</h3>
                      <p className="text-white/80 text-sm font-light opacity-0 group-hover:opacity-100 transition-opacity duration-500 delay-100 mb-4 line-clamp-2">
                        {collection.description}
                      </p>
                      <div className="flex items-center gap-2 text-white text-xs uppercase tracking-widest opacity-0 group-hover:opacity-100 transition-opacity duration-500 delay-200">
                        Explore <ArrowUpRight className="w-3 h-3" />
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

import CustomCursor from './components/CustomCursor';

const App: React.FC = () => {
  return (
    <LanguageProvider>
      <div className="bg-background min-h-screen text-textMain font-sans selection:bg-accent-primary selection:text-white cursor-none">
        <CustomCursor />
        <Navbar />

        <main>
          <Hero />
          <Partners />
          <Expertise />
          <FeaturedListings />
        </main>

        <Footer />
      </div>
    </LanguageProvider>
  );
};

export default App;