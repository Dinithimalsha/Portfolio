import { useEffect, useState } from 'react';
import { motion, useMotionValue, useSpring } from 'framer-motion';
import { useMousePosition } from '../../hooks/useMousePosition';

/**
 * CustomCursor - Premium neon-green ring cursor with magnetic hover effect
 * Follows mouse with spring physics and scales on interactive elements
 */
const CustomCursor = () => {
    const { x: mouseX, y: mouseY } = useMousePosition();
    const [isHovering, setIsHovering] = useState(false);

    // Use motion values for performant animation without re-renders
    const cursorX = useMotionValue(0);
    const cursorY = useMotionValue(0);

    // Apply spring physics for smooth, delayed follow
    const springConfig = { damping: 25, stiffness: 200, mass: 0.5 };
    const cursorXSpring = useSpring(cursorX, springConfig);
    const cursorYSpring = useSpring(cursorY, springConfig);

    // Update cursor position
    useEffect(() => {
        cursorX.set(mouseX - 20); // Offset for center positioning
        cursorY.set(mouseY - 20);
    }, [mouseX, mouseY, cursorX, cursorY]);

    // Detect hovering over interactive elements
    useEffect(() => {
        const handleMouseOver = (e) => {
            const target = e.target;
            const isInteractive =
                target.tagName === 'A' ||
                target.tagName === 'BUTTON' ||
                target.onclick !== null ||
                target.classList.contains('cursor-hover') ||
                target.closest('a, button, [role="button"]');

            setIsHovering(!!isInteractive);
        };

        document.addEventListener('mouseover', handleMouseOver);
        return () => document.removeEventListener('mouseover', handleMouseOver);
    }, []);

    // Hide default cursor
    useEffect(() => {
        document.body.style.cursor = 'none';
        return () => {
            document.body.style.cursor = 'auto';
        };
    }, []);

    return (
        <motion.div
            className="fixed top-0 left-0 w-10 h-10 pointer-events-none z-[9999]"
            style={{
                x: cursorXSpring,
                y: cursorYSpring,
            }}
        >
            <motion.div
                className="w-full h-full rounded-full border-2 border-neon"
                animate={{
                    scale: isHovering ? 1.5 : 1,
                    borderWidth: isHovering ? 3 : 2,
                }}
                transition={{
                    type: 'spring',
                    stiffness: 300,
                    damping: 20,
                }}
            />
        </motion.div>
    );
};

export default CustomCursor;
