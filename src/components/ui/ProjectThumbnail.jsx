import { useState } from 'react';
import { motion } from 'framer-motion';
import clsx from 'clsx';

/**
 * ProjectThumbnail - Displays project image or generates futuristic abstract gradient
 * @param {string} src - Optional image source
 * @param {string} title - Project title (used for deterministic gradient generation)
 * @param {string} className - Additional CSS classes
 */
const ProjectThumbnail = ({ src, title, className }) => {
    const [imageError, setImageError] = useState(false);
    const shouldUseGradient = !src || imageError;

    // Generate deterministic gradient based on title
    const getGradientColors = (str) => {
        const hash = str.split('').reduce((acc, char) => char.charCodeAt(0) + acc, 0);
        const gradients = [
            'from-neon/20 via-cyan/20 to-purple-500/20',
            'from-cyan/20 via-blue-500/20 to-neon/20',
            'from-purple-500/20 via-pink-500/20 to-neon/20',
            'from-blue-500/20 via-cyan/20 to-green-500/20',
            'from-pink-500/20 via-neon/20 to-orange-500/20',
        ];
        return gradients[hash % gradients.length];
    };

    // SVG Grid Pattern for technical look
    const GridPattern = () => (
        <svg className="absolute inset-0 w-full h-full opacity-30" xmlns="http://www.w3.org/2000/svg">
            <defs>
                <pattern id={`grid-${title}`} width="40" height="40" patternUnits="userSpaceOnUse">
                    <path d="M 40 0 L 0 0 0 40" fill="none" stroke="currentColor" strokeWidth="0.5" className="text-neon/30" />
                </pattern>
                <pattern id={`dots-${title}`} width="20" height="20" patternUnits="userSpaceOnUse">
                    <circle cx="10" cy="10" r="1" fill="currentColor" className="text-cyan/50" />
                </pattern>
            </defs>
            <rect width="100%" height="100%" fill={`url(#grid-${title})`} />
            <rect width="100%" height="100%" fill={`url(#dots-${title})`} />
            {/* Crosshair in center */}
            <line x1="50%" y1="0" x2="50%" y2="100%" stroke="currentColor" strokeWidth="1" className="text-neon/20" />
            <line x1="0" y1="50%" x2="100%" y2="50%" stroke="currentColor" strokeWidth="1" className="text-neon/20" />
        </svg>
    );

    // Scanline Effect
    const Scanlines = () => (
        <div
            className="absolute inset-0 pointer-events-none opacity-10"
            style={{
                backgroundImage: 'repeating-linear-gradient(0deg, transparent, transparent 2px, rgba(255, 255, 255, 0.03) 2px, rgba(255, 255, 255, 0.03) 4px)',
            }}
        />
    );

    return (
        <motion.div
            className={clsx(
                'relative w-full h-64 overflow-hidden group',
                className
            )}
            whileHover={{ scale: 1.05 }}
            transition={{ type: 'spring', stiffness: 300, damping: 20 }}
        >
            {shouldUseGradient ? (
                // Generative Gradient Fallback
                <>
                    <motion.div
                        className={clsx(
                            'absolute inset-0 bg-gradient-to-br',
                            getGradientColors(title)
                        )}
                        whileHover={{ rotate: 1 }}
                        transition={{ type: 'spring', stiffness: 200, damping: 15 }}
                    />
                    <GridPattern />
                    <Scanlines />

                    {/* Title overlay on generated thumbnail */}
                    <div className="absolute inset-0 flex items-center justify-center">
                        <h3 className="text-2xl font-space font-bold text-white/80 tracking-tighter text-center px-4">
                            {title}
                        </h3>
                    </div>
                </>
            ) : (
                // Real Image
                <>
                    <motion.img
                        src={src}
                        alt={title}
                        className="w-full h-full object-cover"
                        onError={() => setImageError(true)}
                        whileHover={{ scale: 1.1, rotate: 1 }}
                        transition={{ type: 'spring', stiffness: 200, damping: 15 }}
                    />
                    <Scanlines />
                </>
            )}

            {/* Vignette overlay */}
            <div className="absolute inset-0 bg-gradient-to-t from-carbon/80 via-transparent to-transparent" />
        </motion.div>
    );
};

export default ProjectThumbnail;
