import React from 'react';

const MEDIA = [
    "Architectural Digest", "Vogue Living", "Forbes", "The New York Times", "Elle Decor", "Bloomberg", "Wall Street Journal", "Monocle"
];

const LogoTicker: React.FC = () => {
    return (
        <section className="py-12 bg-white border-b border-stone-100">
            <div className="max-w-7xl mx-auto px-6 mb-8 text-center">
                <p className="text-xs font-serif italic text-textMuted">Featured In</p>
            </div>

            <div className="relative flex overflow-hidden mask-gradient">
                <div className="flex animate-marquee whitespace-nowrap py-2">
                    {[...MEDIA, ...MEDIA, ...MEDIA].map((logo, idx) => (
                        <div key={idx} className="mx-12 opacity-50 hover:opacity-100 transition-opacity duration-300 cursor-default">
                            <span className="text-2xl font-serif text-textMain">{logo}</span>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default LogoTicker;
