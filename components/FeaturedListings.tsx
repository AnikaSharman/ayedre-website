import React from 'react';
import { Bed, Bath, Move, ArrowRight } from 'lucide-react';
import { FEATURED_PROPERTIES } from '../constants';

const FeaturedListings: React.FC = () => {
    return (
        <section id="listings" className="py-32 bg-background">

            <div className="max-w-7xl mx-auto px-6">
                <div className="flex justify-between items-end mb-16">
                    <div>
                        <span className="text-emerald-700 text-xs font-bold uppercase tracking-widest mb-2 block">Curated Living</span>
                        <h2 className="text-4xl md:text-5xl font-serif text-textMain">Latest Arrivals</h2>
                    </div>
                    <a href="#" className="hidden md:flex items-center gap-2 text-sm font-medium border-b border-black pb-1 hover:text-emerald-700 hover:border-emerald-700 transition-colors">
                        View All Properties <ArrowRight className="w-4 h-4" />
                    </a>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                    {FEATURED_PROPERTIES.map((property) => (
                        <div
                            key={property.id}
                            className="group cursor-pointer"
                        >
                            {/* Image Container */}
                            <div className="relative aspect-[4/5] md:aspect-[3/4] overflow-hidden rounded-lg mb-6">
                                <div className="absolute top-4 left-4 z-10 bg-white/90 backdrop-blur text-xs font-bold px-3 py-1 uppercase tracking-wider rounded-sm">
                                    {property.tag}
                                </div>
                                <img
                                    src={property.image}
                                    alt={property.title}
                                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                                />
                                <div className="absolute inset-0 bg-black/10 group-hover:bg-transparent transition-colors"></div>
                            </div>

                            {/* Details */}
                            <div>
                                <div className="flex justify-between items-start mb-2">
                                    <h3 className="text-xl font-serif text-textMain">{property.title}</h3>
                                    <span className="text-lg font-medium text-textMain">{property.price}</span>
                                </div>
                                <p className="text-textMuted text-sm mb-4">{property.location}</p>

                                <div className="flex items-center gap-6 border-t border-stone-200 pt-4">
                                    <div className="flex items-center gap-2 text-sm text-textMuted">
                                        <Bed className="w-4 h-4" />
                                        <span>{property.specs.beds} Beds</span>
                                    </div>
                                    <div className="flex items-center gap-2 text-sm text-textMuted">
                                        <Bath className="w-4 h-4" />
                                        <span>{property.specs.baths} Baths</span>
                                    </div>
                                    <div className="flex items-center gap-2 text-sm text-textMuted">
                                        <Move className="w-4 h-4" />
                                        <span>{property.specs.sqft} sqft</span>
                                    </div>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>

                <div className="mt-12 md:hidden flex justify-center">
                    <button className="w-full py-4 border border-stone-200 rounded-full text-sm font-medium">View All Properties</button>
                </div>
            </div>
        </section>
    );
};

export default FeaturedListings;
