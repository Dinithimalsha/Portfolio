import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Code, Cpu, Palette, Brain, Zap, Gauge } from 'lucide-react';
import { profile } from '../../data/profile';
import useAudio from '../../hooks/useAudio';

/**
 * OperatorDossier - About overlay with radar chart and timeline
 * Slides in from right as a HUD panel
 */
const OperatorDossier = ({ isOpen, onClose }) => {
    const { play } = useAudio();

    // Skills for radar chart (0-100 scale)
    const skills = [
        { name: 'React', value: 95, icon: Code },
        { name: 'Python', value: 90, icon: Brain },
        { name: 'UE5', value: 85, icon: Cpu },
        { name: 'Design', value: 80, icon: Palette },
        { name: 'AI/ML', value: 88, icon: Zap },
        { name: 'Physics', value: 82, icon: Gauge },
    ];

    // Milestones
    const milestones = [
        { year: '2022', event: 'Software Engineer Intern' },
        { year: '2023', event: 'Software Engineer - First AI Racing Project (Neuro Apex)' },
        { year: '2025', event: 'Software Engineer @ Simcentric' },
    ];

    // Calculate radar chart points
    const getRadarPoints = () => {
        const angleStep = (Math.PI * 2) / skills.length;
        const centerX = 120;
        const centerY = 120;
        const maxRadius = 80;

        return skills
            .map((skill, i) => {
                const angle = angleStep * i - Math.PI / 2;
                const radius = (skill.value / 100) * maxRadius;
                const x = centerX + radius * Math.cos(angle);
                const y = centerY + radius * Math.sin(angle);
                return `${x},${y}`;
            })
            .join(' ');
    };

    const handleClose = () => {
        play('click');
        document.body.style.overflow = 'unset';
        onClose();
    };

    // Disable body scroll when overlay is open
    React.useEffect(() => {
        if (isOpen) {
            document.body.style.overflow = 'hidden';
        } else {
            document.body.style.overflow = 'unset';
        }
        return () => {
            document.body.style.overflow = 'unset';
        };
    }, [isOpen]);

    return (
        <AnimatePresence>
            {isOpen && (
                <>
                    <motion.div
                        className="fixed inset-0 bg-black/60 backdrop-blur-sm z-[55]"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        onClick={handleClose}
                    />

                    <motion.div
                        className="fixed right-0 top-0 h-screen w-full md:w-[500px] bg-carbon/95 backdrop-blur-xl border-l border-white/10 z-[60] overflow-y-auto custom-scrollbar"
                        initial={{ x: '100%' }}
                        animate={{ x: 0 }}
                        exit={{ x: '100%' }}
                        transition={{ type: 'spring', stiffness: 300, damping: 30 }}
                        onWheel={(e) => e.stopPropagation()}
                    >
                        <div className="sticky top-0 bg-carbon/95 backdrop-blur-md border-b border-white/10 p-6 z-10 mt-16">
                            <div className="flex items-center justify-between">
                                <div>
                                    <div className="flex items-center gap-2 mb-1">
                                        <div className="w-2 h-2 bg-neon rounded-full animate-pulse" />
                                        <span className="font-mono text-xs text-neon uppercase">Operator Bio</span>
                                    </div>
                                    <h2 className="text-3xl font-space font-bold">DOSSIER</h2>
                                </div>
                                <button
                                    onClick={handleClose}
                                    className="p-2 hover:bg-white/10 rounded-lg transition-colors cursor-hover"
                                    aria-label="Close"
                                >
                                    <X className="w-6 h-6" />
                                </button>
                            </div>
                        </div>

                        <div className="p-6 space-y-8">
                            <div className="relative">
                                <h3 className="text-sm font-mono text-gray-500 uppercase mb-4">Identity</h3>
                                <div className="relative w-32 h-32 mx-auto mb-4">
                                    <img
                                        src="/profile.png"
                                        alt={profile.name}
                                        className="w-full h-full rounded-full object-cover border-2 border-white/10"
                                    />
                                    <motion.div
                                        className="absolute inset-0 border-t-2 border-neon/50 rounded-full"
                                        animate={{ y: [0, 128, 0] }}
                                        transition={{ duration: 3, repeat: Infinity, ease: 'linear' }}
                                    />
                                </div>
                                <div className="text-center">
                                    <h4 className="text-xl font-space font-bold">{profile.name}</h4>
                                    <p className="text-gray-400">{profile.role}</p>
                                    <p className="text-sm text-gray-600 mt-1">{profile.location}</p>
                                </div>
                            </div>

                            <div>
                                <h3 className="text-sm font-mono text-gray-500 uppercase mb-4">Skill Matrix</h3>
                                <div className="relative">
                                    <svg viewBox="0 0 400 400" className="w-full max-w-md mx-auto">
                                        {/* Outer hexagon guide */}
                                        <polygon
                                            points={skills.map((_, i) => {
                                                const angle = (Math.PI * 2 * i) / skills.length - Math.PI / 2;
                                                return `${200 + 90 * Math.cos(angle)},${200 + 90 * Math.sin(angle)}`;
                                            }).join(' ')}
                                            fill="none"
                                            stroke="currentColor"
                                            strokeWidth="0.5"
                                            className="text-white/10"
                                        />

                                        {/* Grid lines at different scales */}
                                        {[0.25, 0.5, 0.75, 1].map((scale) => (
                                            <polygon
                                                key={scale}
                                                points={skills.map((_, i) => {
                                                    const angle = (Math.PI * 2 * i) / skills.length - Math.PI / 2;
                                                    return `${200 + 90 * scale * Math.cos(angle)},${200 + 90 * scale * Math.sin(angle)}`;
                                                }).join(' ')}
                                                fill="none"
                                                stroke="currentColor"
                                                strokeWidth="0.3"
                                                className="text-white/5"
                                            />
                                        ))}

                                        {/* Data polygon */}
                                        <motion.polygon
                                            points={skills.map((skill, i) => {
                                                const angle = (Math.PI * 2 * i) / skills.length - Math.PI / 2;
                                                const radius = (skill.value / 100) * 90;
                                                const x = 200 + radius * Math.cos(angle);
                                                const y = 200 + radius * Math.sin(angle);
                                                return `${x},${y}`;
                                            }).join(' ')}
                                            fill="currentColor"
                                            fillOpacity="0.2"
                                            stroke="currentColor"
                                            strokeWidth="2"
                                            className="text-neon"
                                            initial={{ scale: 0 }}
                                            animate={{ scale: 1 }}
                                            transition={{ delay: 0.3, duration: 0.6, type: 'spring' }}
                                        />

                                        {/* Labels with proper spacing */}
                                        {skills.map((skill, i) => {
                                            const angle = (Math.PI * 2 * i) / skills.length - Math.PI / 2;
                                            const x = 200 + 165 * Math.cos(angle);
                                            const y = 200 + 165 * Math.sin(angle);
                                            return (
                                                <text
                                                    key={skill.name}
                                                    x={x}
                                                    y={y}
                                                    textAnchor="middle"
                                                    className="text-sm font-mono fill-gray-300"
                                                    dominantBaseline="middle"
                                                >
                                                    {skill.name}
                                                </text>
                                            );
                                        })}
                                    </svg>
                                </div>
                            </div>

                            <div>
                                <h3 className="text-sm font-mono text-gray-500 uppercase mb-4">Timeline</h3>
                                <div className="relative pl-8">
                                    <div className="absolute left-2 top-0 bottom-0 w-px bg-white/10" />
                                    {milestones.map((milestone, index) => (
                                        <motion.div
                                            key={milestone.year}
                                            className="relative mb-6 last:mb-0"
                                            initial={{ opacity: 0, x: -20 }}
                                            animate={{ opacity: 1, x: 0 }}
                                            transition={{ delay: 0.5 + index * 0.1 }}
                                        >
                                            <div className="absolute left-[-1.75rem] top-1 w-3 h-3 rounded-full bg-neon border-2 border-carbon" />
                                            <div className="font-mono text-sm text-neon">{milestone.year}</div>
                                            <div className="text-gray-300">{milestone.event}</div>
                                        </motion.div>
                                    ))}
                                </div>
                            </div>

                            <div>
                                <h3 className="text-sm font-mono text-gray-500 uppercase mb-4">Mission Brief</h3>
                                <p className="text-gray-300 leading-relaxed">{profile.about.extended}</p>
                            </div>
                        </div>
                    </motion.div>
                </>
            )}
        </AnimatePresence>
    );
};

export default OperatorDossier;
