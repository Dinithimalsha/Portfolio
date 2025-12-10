import { useEffect, useRef } from 'react';
import Lenis from 'lenis';

/**
 * SmoothScroll wrapper using Lenis for butter-smooth scrolling
 * Optimized for premium, luxury website feel
 */
const SmoothScroll = ({ children }) => {
    const lenisRef = useRef(null);

    useEffect(() => {
        // Initialize Lenis with performance-optimized settings
        lenisRef.current = new Lenis({
            duration: 1.2,          // Smooth, luxurious scroll duration
            easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)), // Custom easing curve
            smoothWheel: true,      // Smooth wheel scrolling
            smoothTouch: false,     // Disable on touch devices to prevent conflicts
            touchMultiplier: 2,     // Touch scroll speed multiplier
            infinite: false,
            wheelMultiplier: 1,     // Wheel scroll speed
            normalizeWheel: true,   // Normalize wheel delta
        });

        // Request animation frame loop
        function raf(time) {
            lenisRef.current.raf(time);
            requestAnimationFrame(raf);
        }

        requestAnimationFrame(raf);

        // Cleanup
        return () => {
            lenisRef.current?.destroy();
        };
    }, []);

    return <div>{children}</div>;
};

export default SmoothScroll;
