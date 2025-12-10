import { useState } from 'react';
import { motion } from 'framer-motion';
import useAudio from '../../hooks/useAudio';

/**
 * Navbar - Fixed navigation with glassmorphism and audio-enhanced interactions
 */
const Navbar = ({ onAboutClick, onContactClick }) => {
    const { play } = useAudio();

    const handleWorkClick = (e) => {
        e.preventDefault();
        play('click');
        document.getElementById('work')?.scrollIntoView({ behavior: 'smooth' });
    };

    const handleAboutClick = () => {
        play('open');
        onAboutClick();
    };

    const handleContactClick = () => {
        play('open');
        onContactClick();
    };

    return (
        <motion.nav
            className="fixed top-0 left-0 right-0 z-50 glass"
            initial={{ y: -100, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{
                type: 'spring',
                stiffness: 100,
                damping: 20,
                delay: 0.2,
            }}
        >
            <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
                {/* Logo */}
                <motion.div
                    className="text-2xl font-space font-bold tracking-tighter"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.4 }}
                >
                    <span className="text-neon">NEBULA</span>
                </motion.div>

                {/* Navigation Links */}
                <div className="flex items-center gap-8">
                    <a
                        href="#work"
                        onClick={handleWorkClick}
                        className="text-sm font-medium hover:text-neon transition-colors cursor-hover relative group"
                    >
                        Work
                        <span className="absolute -bottom-1 left-0 w-0 h-px bg-neon group-hover:w-full transition-all duration-300" />
                    </a>
                    <button
                        onClick={handleAboutClick}
                        className="text-sm font-medium hover:text-neon transition-colors cursor-hover relative group"
                    >
                        About
                        <span className="absolute -bottom-1 left-0 w-0 h-px bg-neon group-hover:w-full transition-all duration-300" />
                    </button>
                    <button
                        onClick={handleContactClick}
                        className="text-sm font-medium hover:text-neon transition-colors cursor-hover relative group"
                    >
                        Contact
                        <span className="absolute -bottom-1 left-0 w-0 h-px bg-neon group-hover:w-full transition-all duration-300" />
                    </button>
                </div>
            </div>
        </motion.nav>
    );
};

export default Navbar;
