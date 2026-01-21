import React, { useState } from 'react';
import { motion, useScroll, useMotionValueEvent } from 'framer-motion';
import { Search, Menu } from 'lucide-react';
import { NAV_ITEMS } from '../constants';
import Logo from './Logo';

const Navbar: React.FC = () => {
    const [scrolled, setScrolled] = useState(false);
    const { scrollY } = useScroll();

    useMotionValueEvent(scrollY, "change", (latest) => {
        setScrolled(latest > 50);
    });

    return (
        <motion.nav
            className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${scrolled
                ? 'bg-white/95 backdrop-blur-md border-b border-stone-200 py-4 text-textMain'
                : 'bg-transparent py-8 text-white'
                }`}
        >
            <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">

                {/* Brand - Left */}
                <a href="#" className="flex flex-col group">
                    <Logo
                        variant={scrolled ? 'scrolled' : 'hero'}
                        className={`transition-all duration-500 ${scrolled
                            ? 'h-12'
                            : 'h-20 drop-shadow-[0_0_20px_rgba(255,255,255,0.3)]'
                            }`}
                    />
                </a>

                {/* Links - Center */}
                <div className="hidden md:flex items-center gap-10 absolute left-1/2 -translate-x-1/2">
                    {NAV_ITEMS.map((item) => (
                        <a key={item.label} href={item.href} className="text-xs font-medium hover:opacity-60 transition-opacity uppercase tracking-widest">
                            {item.label}
                        </a>
                    ))}
                </div>

                {/* Actions - Right */}
                <div className="flex items-center gap-6">
                    <button className={`hidden md:flex text-xs uppercase tracking-widest border-b border-transparent hover:border-current transition-all pb-0.5`}>
                        Contact Us
                    </button>
                    <button className={`p-2 rounded-full transition-colors ${scrolled ? 'hover:bg-stone-100' : 'hover:bg-white/10'}`}>
                        <Search className="w-4 h-4" />
                    </button>
                    <button className="md:hidden">
                        <Menu className="w-5 h-5" />
                    </button>
                </div>

            </div>
        </motion.nav>
    );
};

export default Navbar;
