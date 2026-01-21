import React from 'react';

const PARTNERS = [
    "WKL GmbH",
    "Rohwedder",
    "VI-BIM Solutions",
    "MultiOne",
    "Kaayoo"
];

const Partners: React.FC = () => {
    return (
        <section className="py-12 bg-white border-b border-stone-100">
            <div className="max-w-7xl mx-auto px-6 mb-8 text-center">
                <p className="text-xs font-serif italic text-textMuted">Our Trusted Partners</p>
            </div>

            <div className="flex flex-wrap justify-center items-center gap-12 md:gap-24 opacity-60">
                {PARTNERS.map((partner, idx) => (
                    <div key={idx} className="cursor-default hover:opacity-100 transition-opacity duration-300">
                        <span className="text-xl md:text-2xl font-serif text-textMain">{partner}</span>
                    </div>
                ))}
            </div>
        </section>
    );
};

export default Partners;
