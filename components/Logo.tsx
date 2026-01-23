import React from 'react';

interface LogoProps {
    className?: string;
    variant?: 'default' | 'hero' | 'white' | 'scrolled';
}

const Logo: React.FC<LogoProps> = ({ className = "h-12", variant = 'default' }) => {
    return (
        <div className={`flex items-center ${className}`}>
            <img
                src="/logo_transparent.png"
                alt="Ayed Real Estate"
                className="w-auto h-full object-contain"
                style={{
                    imageRendering: 'high-quality'
                }}
            />
        </div>
    );
};

export default Logo;
