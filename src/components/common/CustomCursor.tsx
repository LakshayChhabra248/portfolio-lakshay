import { useEffect, useState } from 'react';
import { motion, useMotionValue, useSpring } from 'framer-motion';
import './Cursor.css';

const CustomCursor = () => {
    const cursorX = useMotionValue(-100);
    const cursorY = useMotionValue(-100);
    const springConfig = { damping: 25, stiffness: 700 };
    const cursorXSpring = useSpring(cursorX, springConfig);
    const cursorYSpring = useSpring(cursorY, springConfig);

    const [isHovering, setIsHovering] = useState(false);
    const [isClicking, setIsClicking] = useState(false);

    useEffect(() => {
        const moveCursor = (e: MouseEvent) => {
            cursorX.set(e.clientX - 16);
            cursorY.set(e.clientY - 16);
        };

        const handleMouseDown = () => setIsClicking(true);
        const handleMouseUp = () => setIsClicking(false);

        const handleMouseOver = (e: MouseEvent) => {
            const target = e.target as HTMLElement;
            if (target.tagName === 'A' || target.tagName === 'BUTTON' || target.closest('a') || target.closest('button')) {
                setIsHovering(true);
            } else {
                setIsHovering(false);
            }
        };

        window.addEventListener('mousemove', moveCursor);
        window.addEventListener('mousedown', handleMouseDown);
        window.addEventListener('mouseup', handleMouseUp);
        window.addEventListener('mouseover', handleMouseOver);

        return () => {
            window.removeEventListener('mousemove', moveCursor);
            window.removeEventListener('mousedown', handleMouseDown);
            window.removeEventListener('mouseup', handleMouseUp);
            window.removeEventListener('mouseover', handleMouseOver);
        };
    }, [cursorX, cursorY]);

    return (
        <>
            {/* Main Cursor (The Teer/Arrow) */}
            <motion.div
                className={`custom-cursor ${isHovering ? 'hover' : ''} ${isClicking ? 'clicking' : ''}`}
                style={{
                    translateX: cursorXSpring,
                    translateY: cursorYSpring,
                    rotate: -45,
                }}
            >
                <svg width="32" height="32" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path d="M12 2L2 22L12 18L22 22L12 2Z" fill="var(--color-gold)" stroke="var(--color-agni)" strokeWidth="2" />
                </svg>
            </motion.div>
            {/* Trailing Aura */}
            <motion.div
                className="cursor-trail"
                style={{
                    translateX: cursorX,
                    translateY: cursorY,
                }}
                transition={{ duration: 0.1 }}
            />

            {/* Lightning Sparks (Vajra Strike) */}
            {isClicking && [...Array(3)].map((_, i) => (
                <motion.div
                    key={i}
                    className="cursor-spark"
                    style={{
                        translateX: cursorX,
                        translateY: cursorY,
                    }}
                    initial={{ opacity: 1, scale: 0, x: 0, y: 0 }}
                    animate={{
                        opacity: 0,
                        scale: 2,
                        x: (Math.random() - 0.5) * 50,
                        y: (Math.random() - 0.5) * 50
                    }}
                    transition={{ duration: 0.3 }}
                />
            ))}
        </>
    );
};

export default CustomCursor;
