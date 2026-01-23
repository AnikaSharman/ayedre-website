import React, { useRef } from 'react';
import { motion, useScroll, useTransform, useMotionValue, useSpring } from 'framer-motion';
import { CONTENT } from '../constants';
import Magnetic from './Magnetic';

const Hero: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollY } = useScroll();

  // Parallax effect for background
  const yBg = useTransform(scrollY, [0, 1000], [0, 200]);
  const opacityHero = useTransform(scrollY, [0, 500], [1, 0]);

  // Mouse move effect for construction lines (subtle parallax)
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const springX = useSpring(mouseX, { stiffness: 50, damping: 20 });
  const springY = useSpring(mouseY, { stiffness: 50, damping: 20 });

  const handleMouseMove = (e: React.MouseEvent) => {
    const { clientX, clientY } = e;
    const { innerWidth, innerHeight } = window;
    // Normalize -1 to 1
    const x = (clientX / innerWidth) - 0.5;
    const y = (clientY / innerHeight) - 0.5;
    mouseX.set(x * 20); // Move 20px max
    mouseY.set(y * 20);
  };

  // Staggered text reveal configuration
  const title = CONTENT.hero.title;
  const words = title.split(" ");

  const containerVars = {
    hidden: { opacity: 0 },
    visible: (i = 1) => ({
      opacity: 1,
      transition: { staggerChildren: 0.12, delayChildren: 0.3 }
    })
  };

  const childVars = {
    visible: {
      y: 0,
      opacity: 1,
      transition: {
        type: "spring",
        damping: 12,
        stiffness: 100
      }
    },
    hidden: {
      y: 50,
      opacity: 0,
      transition: {
        type: "spring",
        damping: 12,
        stiffness: 100
      }
    }
  };

  return (
    <div
      ref={containerRef}
      onMouseMove={handleMouseMove}
      className="relative h-screen min-h-[800px] w-full overflow-hidden flex items-center justify-center bg-stone-900"
    >
      {/* Cinematic Background with Ken Burns Effect */}
      <motion.div
        style={{ y: yBg, opacity: opacityHero }}
        className="absolute inset-0 z-0"
      >
        <motion.div
          initial={{ scale: 1.1 }}
          animate={{ scale: 1.0 }}
          transition={{ duration: 10, ease: "easeOut" }}
          className="w-full h-full bg-cover bg-center"
          style={{
            backgroundImage: `url('/hero_bg.png')`,
            filter: 'brightness(0.6) contrast(1.1) saturate(0.9)'
          }}
        />
        {/* Gradient Overlay for text readability */}
        <div className="absolute inset-0 bg-gradient-to-r from-black/60 via-black/30 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-black/20" />
      </motion.div>

      {/* Film Grain Texture */}
      <div className="bg-noise" />

      {/* Animated Construction Lines (Parallax) */}
      <div className="absolute inset-0 z-10 pointer-events-none overflow-hidden opacity-30 mix-blend-screen">
        <motion.div
          style={{ x: springX, height: "100%" }}
          className="absolute left-[20%] top-0 w-[1px] bg-white/20"
        />
        <motion.div
          style={{ y: springY, width: "100%" }}
          className="absolute top-[35%] left-0 h-[1px] bg-white/20"
        />
        {/* Floating Architectural Elements (SVG Blueprints) */}
        <motion.div
          animate={{ y: [0, -20, 0], opacity: [0.1, 0.2, 0.1] }}
          transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
          className="absolute top-[10%] right-[10%] w-64 h-64 border border-white/10 rounded-full"
        />
        <motion.div
          animate={{ y: [0, 30, 0], rotate: [0, 45, 0], opacity: [0.05, 0.15, 0.05] }}
          transition={{ duration: 12, repeat: Infinity, ease: "easeInOut" }}
          className="absolute bottom-[20%] left-[5%] w-96 h-[1px] bg-white/10 origin-left"
        />

        {/* Crosshair Marker */}
        <motion.div
          style={{ x: springX, y: springY }}
          className="absolute top-[35%] left-[20%] w-6 h-6 -ml-3 -mt-3 border border-white/40 rounded-full flex items-center justify-center"
        >
          <div className="w-1 h-1 bg-white/60 rounded-full" />
        </motion.div>
      </div>

      {/* Content */}
      <div className="relative z-20 w-full max-w-7xl px-6 grid grid-cols-1 md:grid-cols-12 gap-12 items-end pb-24">

        <div className="md:col-span-8">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 1, delay: 0.5 }}
            className="flex items-center gap-4 mb-8"
          >
            <div className="h-[1px] w-12 bg-white/50" />
            <span className="text-white/80 text-xs uppercase tracking-[0.3em] font-light">
              Architecture • Engineering • Investment
            </span>
          </motion.div>

          <motion.div
            variants={containerVars}
            initial="hidden"
            animate="visible"
            className="overflow-hidden mb-10"
          >
            <h1 className="text-5xl sm:text-6xl md:text-8xl lg:text-9xl font-serif text-white tracking-tight leading-[0.9]">
              {words.map((word, index) => (
                <motion.span variants={childVars} key={index} className="inline-block mr-[0.2em] last:mr-0">
                  {word}
                </motion.span>
              ))}
            </h1>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 1.2 }}
            className="flex flex-col sm:flex-row gap-6 h-fit"
          >
            <Magnetic strength={0.2}>
              <button className="group relative px-10 py-5 bg-white text-black text-xs uppercase tracking-[0.2em] font-bold overflow-hidden transition-all hover:pr-12">
                <span className="relative z-10">Explore Projects</span>
                <span className="absolute right-4 opacity-0 group-hover:opacity-100 transition-opacity">→</span>
              </button>
            </Magnetic>

            <Magnetic strength={0.2}>
              <button className="relative px-10 py-5 border border-white/20 text-white text-xs uppercase tracking-[0.2em] font-medium hover:bg-white/5 transition-colors backdrop-blur-[2px]">
                Invest With Us
              </button>
            </Magnetic>
          </motion.div>
        </div>

        <div className="md:col-span-4 text-white/70 text-sm md:text-base font-light leading-relaxed border-t border-white/10 pt-8 pl-0 md:pl-4 glass-panel backdrop-blur-[2px]">
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 1.5 }}
          >
            {CONTENT.hero.subtitle}
          </motion.p>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 1.8 }}
            className="mt-8 flex items-center gap-3 text-white text-xs uppercase tracking-widest"
          >
            <span className="w-2 h-2 rounded-full bg-emerald-500 shadow-[0_0_10px_rgba(16,185,129,0.5)] animate-pulse"></span>
            Berlin based — Operating Globally
          </motion.div>
        </div>

      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2, duration: 1 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 z-20"
      >
        <span className="text-[10px] uppercase tracking-widest text-white/50">Scroll</span>
        <div className="w-[1px] h-12 bg-gradient-to-b from-white/50 to-transparent" />
      </motion.div>

    </div>
  );
};

export default Hero;