import React, { useEffect, useState, useRef } from 'react';
import Navigation from './components/Navigation';
import Hero from './components/Hero';
import Services from './components/Services';
import Portfolio from './components/Portfolio';
import About from './components/About';
import Contact from './components/Contact';
import Footer from './components/Footer';

function App() {
  const [isHovering, setIsHovering] = useState(false);
  const cursorDotRef = useRef<HTMLDivElement>(null);
  const cursorOutlineRef = useRef<HTMLDivElement>(null);

  // Custom Cursor Logic
  useEffect(() => {
    const moveCursor = (e: MouseEvent) => {
      const posX = e.clientX;
      const posY = e.clientY;

      if (cursorDotRef.current) {
        cursorDotRef.current.style.transform = `translate(${posX}px, ${posY}px) translate(-50%, -50%)`;
      }
      
      // Add slight delay/lag to outline for fluid feel
      if (cursorOutlineRef.current) {
        cursorOutlineRef.current.animate({
          transform: `translate(${posX}px, ${posY}px) translate(-50%, -50%)`
        }, { duration: 800, fill: "forwards", easing: "cubic-bezier(0.16, 1, 0.3, 1)" });
      }
    };

    const handleMouseOver = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      if (target.matches('a, button, input, textarea, select, .cursor-pointer') || target.closest('a, button, .cursor-pointer')) {
        setIsHovering(true);
      } else {
        setIsHovering(false);
      }
    };

    window.addEventListener('mousemove', moveCursor);
    window.addEventListener('mouseover', handleMouseOver);

    return () => {
      window.removeEventListener('mousemove', moveCursor);
      window.removeEventListener('mouseover', handleMouseOver);
    };
  }, []);

  // Global scroll reveal handler
  useEffect(() => {
    const observerOptions = {
      root: null,
      rootMargin: '0px',
      threshold: 0.15
    };

    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('active');
        }
      });
    }, observerOptions);

    // Observe all types of reveal elements
    const elements = document.querySelectorAll('.reveal-fade, .reveal-text, .reveal-image, .reveal');
    elements.forEach(el => observer.observe(el));

    return () => observer.disconnect();
  }, []);

  return (
    <div className={`min-h-screen flex flex-col font-sans selection:bg-primary selection:text-white ${isHovering ? 'cursor-hovered' : ''}`}>
      {/* Cinematic Grain Overlay */}
      <div className="bg-noise"></div>
      
      {/* Custom Cursor Elements (Hidden on touch devices via CSS) */}
      <div ref={cursorDotRef} className="cursor-dot hidden md:block"></div>
      <div ref={cursorOutlineRef} className="cursor-outline hidden md:block"></div>

      <Navigation />
      <main className="flex-grow">
        <Hero />
        <Services />
        <Portfolio />
        <About />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}

export default App;