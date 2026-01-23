import React, { useEffect, useState, useRef } from 'react';
import { motion, useSpring, useMotionValue } from 'framer-motion';

const CustomCursor = () => {
    const [isPointer, setIsPointer] = useState(false);
    const cursorX = useMotionValue(-100);
    const cursorY = useMotionValue(-100);

    const springConfig = { damping: 25, stiffness: 150 };
    const cursorXSpring = useSpring(cursorX, springConfig);
    const cursorYSpring = useSpring(cursorY, springConfig);

    useEffect(() => {
        const moveCursor = (e: MouseEvent) => {
            cursorX.set(e.clientX);
            cursorY.set(e.clientY);
        };

        const handleMouseOver = (e: MouseEvent) => {
            const target = e.target as HTMLElement;
            if (
                target.matches('a, button, input, textarea, select, .cursor-pointer') ||
                target.closest('a, button, .cursor-pointer')
            ) {
                setIsPointer(true);
            } else {
                setIsPointer(false);
            }
        };

        window.addEventListener('mousemove', moveCursor);
        window.addEventListener('mouseover', handleMouseOver);

        return () => {
            window.removeEventListener('mousemove', moveCursor);
            window.removeEventListener('mouseover', handleMouseOver);
        };
    }, [cursorX, cursorY]);

    return (
        <>
            {/* Main Inner Dot / Crosshair */}
            <motion.div
                className="fixed top-0 left-0 w-2 h-2 bg-accent-primary rounded-full pointer-events-none z-[9999] mix-blend-difference"
                style={{
                    x: cursorXSpring,
                    y: cursorYSpring,
                    translateX: '-50%',
                    translateY: '-50%',
                }}
            />

            {/* Outer Ring / Interaction Feedback */}
            <motion.div
                className="fixed top-0 left-0 w-10 h-10 border border-accent-primary rounded-full pointer-events-none z-[9998] mix-blend-difference"
                animate={{
                    scale: isPointer ? 1.5 : 1,
                    opacity: 1,
                    borderWidth: isPointer ? '2px' : '1px',
                }}
                transition={{ type: 'spring', damping: 20, stiffness: 200 }}
                style={{
                    x: cursorXSpring,
                    y: cursorYSpring,
                    translateX: '-50%',
                    translateY: '-50%',
                }}
            />

            {/* Subtle Crosshair Lines */}
            <motion.div
                className="fixed top-0 left-0 pointer-events-none z-[9997] mix-blend-difference"
                style={{
                    x: cursorXSpring,
                    y: cursorYSpring,
                    translateX: '-50%',
                    translateY: '-50%',
                }}
            >
                <motion.div
                    className="absolute w-20 h-[1px] bg-white/20 -translate-x-1/2"
                    animate={{ width: isPointer ? 0 : 80 }}
                />
                <motion.div
                    className="absolute h-20 w-[1px] bg-white/20 -translate-y-1/2"
                    animate={{ height: isPointer ? 0 : 80 }}
                />
            </motion.div>
        </>
    );
};

export default CustomCursor;
