import { motion } from 'framer-motion';
import { techStack } from '../../data/tech';

/**
 * TechMarquee - Infinite scrolling tech stack ticker
 * Styled like a stock market ribbon for premium feel
 */
const TechMarquee = () => {
    // Duplicate the array for seamless looping
    const duplicatedTech = [...techStack, ...techStack];

    return (
        <div className="relative w-full overflow-hidden border-t border-b border-white/10 bg-black/20 py-4">
            {/* Gradient fade on edges */}
            <div className="absolute left-0 top-0 bottom-0 w-32 bg-gradient-to-r from-void to-transparent z-10" />
            <div className="absolute right-0 top-0 bottom-0 w-32 bg-gradient-to-l from-void to-transparent z-10" />

            {/* Scrolling container */}
            <motion.div
                className="flex gap-12"
                animate={{
                    x: [0, -50 * techStack.length],
                }}
                transition={{
                    x: {
                        repeat: Infinity,
                        repeatType: "loop",
                        duration: 40,
                        ease: "linear",
                    },
                }}
            >
                {duplicatedTech.map((tech, index) => (
                    <div
                        key={`${tech.name}-${index}`}
                        className="flex items-center gap-3 font-mono text-sm text-gray-500 hover:text-neon transition-colors whitespace-nowrap"
                    >
                        <span className="text-xl">{tech.icon}</span>
                        <span className="font-medium">{tech.name}</span>
                        <span className="text-xs text-gray-700">/{tech.category}</span>
                    </div>
                ))}
            </motion.div>
        </div>
    );
};

export default TechMarquee;
