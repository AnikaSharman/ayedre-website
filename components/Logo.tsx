import React, { useEffect, useRef, useState } from 'react';

interface LogoProps {
    className?: string;
    variant?: 'default' | 'hero' | 'white' | 'scrolled';
}

const Logo: React.FC<LogoProps> = ({ className = "h-12", variant = 'default' }) => {
    const [logoDataUrl, setLogoDataUrl] = useState<string | null>(null);

    useEffect(() => {
        const img = new Image();
        img.src = '/logo.png';
        img.crossOrigin = 'anonymous';

        img.onload = () => {
            const canvas = document.createElement('canvas');
            const ctx = canvas.getContext('2d');
            if (!ctx) return;

            // Brand Colors
            const BRAND_BLUE = { r: 37, g: 99, b: 235 }; // #2563eb

            // High DPI support
            const dpr = window.devicePixelRatio || 1;
            canvas.width = img.width * dpr;
            canvas.height = img.height * dpr;

            ctx.scale(dpr, dpr);
            ctx.drawImage(img, 0, 0);

            const imageData = ctx.getImageData(0, 0, canvas.width, canvas.height);
            const data = imageData.data;

            for (let i = 0; i < data.length; i += 4) {
                const r = data[i];
                const g = data[i + 1];
                const b = data[i + 2];
                const a = data[i + 3];

                if (a > 10) { // If pixel is not transparent
                    const isGrey = Math.abs(r - g) < 20 && Math.abs(g - b) < 20 && Math.abs(r - b) < 20;
                    const isBlue = b > r + 30 && b > g + 30; // Heuristic for the blue part

                    if (variant === 'white') {
                        // Everything White
                        data[i] = 255;
                        data[i + 1] = 255;
                        data[i + 2] = 255;
                    } else if (variant === 'hero') {
                        // AYED (Blue part) -> White
                        // REAL ESTATE (Grey part) -> Brighter Blue for visibility
                        if (isBlue) {
                            data[i] = 255;
                            data[i + 1] = 255;
                            data[i + 2] = 255;
                        } else if (isGrey) {
                            // Bright blue #60a5fa
                            data[i] = 96;
                            data[i + 1] = 165;
                            data[i + 2] = 250;
                        }
                    } else if (variant === 'scrolled' || variant === 'default') {
                        // AYED (Blue part) -> Blue (keep or enforce brand blue)
                        // REAL ESTATE (Grey part) -> Blue
                        if (isBlue || isGrey) {
                            data[i] = BRAND_BLUE.r;
                            data[i + 1] = BRAND_BLUE.g;
                            data[i + 2] = BRAND_BLUE.b;
                        }
                    }
                }
            }

            ctx.putImageData(imageData, 0, 0);
            setLogoDataUrl(canvas.toDataURL());
        };
    }, [variant]);

    return (
        <div className={`flex items-center ${className}`}>
            {logoDataUrl ? (
                <img
                    src={logoDataUrl}
                    alt="Ayed Real Estate"
                    className="w-auto h-full object-contain"
                    style={{
                        imageRendering: 'auto'
                    }}
                />
            ) : (
                <div className="h-full aspect-[3/1] bg-white/5 animate-pulse rounded" />
            )}
        </div>
    );
};

export default Logo;
