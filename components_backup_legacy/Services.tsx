import React, { useRef, useState } from 'react';
import { SectionId, Service } from '../types';
import { SERVICES } from '../constants';
import * as Icons from 'lucide-react';

const Services: React.FC = () => {
  return (
    <section id={SectionId.SERVICES} className="py-32 bg-surface relative z-10">
      <div className="max-w-[1400px] mx-auto px-6 lg:px-12">
        
        <div className="flex flex-col md:flex-row justify-between items-end mb-24">
          <div className="max-w-2xl">
            <span className="text-primary font-bold tracking-[0.2em] text-xs uppercase mb-4 block reveal-fade">Our Expertise</span>
            <div className="reveal-text-wrapper">
                <h2 className="text-primary font-serif text-5xl md:text-6xl leading-tight reveal-text">
                Comprehensive <br/>Design Solutions
                </h2>
            </div>
          </div>
          <p className="mt-8 md:mt-0 text-gray-500 max-w-md text-lg font-light leading-relaxed reveal-fade stagger-2">
             We combine technical precision with aesthetic vision to create spaces that inspire.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {SERVICES.map((service, index) => (
            <ServiceCard key={service.id} service={service} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
};

const ServiceCard: React.FC<{ service: Service; index: number }> = ({ service, index }) => {
    const cardRef = useRef<HTMLDivElement>(null);
    const [position, setPosition] = useState({ x: 0, y: 0 });
    const [opacity, setOpacity] = useState(0);

    const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
        if (!cardRef.current) return;
        const rect = cardRef.current.getBoundingClientRect();
        setPosition({ x: e.clientX - rect.left, y: e.clientY - rect.top });
        setOpacity(1);
    };

    const handleMouseLeave = () => {
        setOpacity(0);
    };

    const IconComponent = (Icons as any)[service.iconName] || Icons.HelpCircle;

    return (
        <div 
        ref={cardRef}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        className={`reveal-fade stagger-${(index % 3) + 1} relative group p-10 bg-white hover:bg-white transition-all duration-500 cursor-pointer shadow-card hover:shadow-luxury overflow-hidden border border-transparent`}
        >
            {/* Spotlight Effect */}
            <div 
                className="pointer-events-none absolute -inset-px opacity-0 transition duration-300"
                style={{
                    opacity,
                    background: `radial-gradient(600px circle at ${position.x}px ${position.y}px, rgba(15, 28, 48, 0.08), transparent 40%)`
                }}
            />

            <div className="relative z-10">
                <div className="mb-12 text-primary group-hover:text-accent transition-colors duration-500 transform group-hover:scale-110 origin-left">
                    <IconComponent size={40} strokeWidth={1} />
                </div>
                
                <h3 className="text-2xl font-serif text-primary mb-6 transition-colors duration-300">
                    {service.title}
                </h3>
                
                <p className="text-gray-500 leading-relaxed font-light transition-colors duration-300">
                    {service.description}
                </p>
                
                <div className="mt-10 w-full h-[1px] bg-gray-100 group-hover:bg-accent/30 transition-colors"></div>
            </div>
        </div>
    );
};

export default Services;