import { motion } from 'framer-motion';
import { MapPin, Github, Linkedin, BookOpen, Mail } from 'lucide-react';
import { profile } from '../../data/profile';
import { coreSpecializations } from '../../data/tech';
import TechMarquee from '../ui/TechMarquee';

/**
 * Hero - Identity HUD / Driver Profile Dashboard
 * Full-screen command center with status indicators and tech marquee
 */
const Hero = () => {
    return (
        <section className="relative min-h-screen flex flex-col">
            {/* Main Grid Container */}
            <div className="flex-1 grid grid-cols-1 lg:grid-cols-12 gap-6 p-6 lg:p-8">

                {/* LEFT: Driver Card / Identity Panel */}
                <motion.div
                    className="lg:col-span-5 flex flex-col justify-center"
                    initial={{ opacity: 0, x: -50 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.8, ease: 'easeOut' }}
                >
                    <div className="glass backdrop-blur-xl rounded-2xl p-8 lg:p-12 border border-white/10">
                        {/* Status Indicator */}
                        <div className="flex items-center gap-2 mb-6">
                            <motion.div
                                className="w-2 h-2 rounded-full bg-neon"
                                animate={{
                                    opacity: [1, 0.5, 1],
                                }}
                                transition={{
                                    duration: 2,
                                    repeat: Infinity,
                                    ease: 'easeInOut',
                                }}
                            />
                            <span className="font-mono text-xs text-neon tracking-wider">
                                {profile.status}
                            </span>
                        </div>

                        {/* Name */}
                        <h1 className="text-5xl lg:text-6xl font-space font-bold tracking-tighter mb-4 leading-none">
                            {profile.name}
                        </h1>

                        {/* Role */}
                        <h2 className="text-xl text-gray-400 mb-6">
                            {profile.role}
                        </h2>

                        {/* Location */}
                        <div className="flex items-center gap-2 text-gray-500 mb-8">
                            <MapPin className="w-4 h-4" />
                            <span className="text-sm">{profile.location}</span>
                        </div>

                        {/* Bio - Typing Effect Placeholder */}
                        <div className="mb-8 border-l-2 border-neon/30 pl-4">
                            <p className="text-gray-300 leading-relaxed">
                                {profile.about.short}
                            </p>
                        </div>

                        {/* Core Tech Grid */}
                        <div className="grid grid-cols-2 gap-3 mb-8">
                            {Object.entries(coreSpecializations).slice(0, 4).map(([key, techs]) => (
                                <div key={key} className="bg-white/5 rounded-lg p-3 border border-white/5">
                                    <h3 className="text-xs font-mono text-neon uppercase mb-2">{key}</h3>
                                    <p className="text-xs text-gray-500 line-clamp-1">
                                        {techs.slice(0, 2).join(', ')}
                                    </p>
                                </div>
                            ))}
                        </div>

                        {/* Social Links */}
                        <div className="flex items-center gap-4">
                            <a
                                href={profile.social.github}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="p-3 glass glass-hover rounded-full cursor-hover group"
                                aria-label="GitHub"
                            >
                                <Github className="w-5 h-5 group-hover:text-neon transition-colors" />
                            </a>
                            <a
                                href={profile.social.linkedin}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="p-3 glass glass-hover rounded-full cursor-hover group"
                                aria-label="LinkedIn"
                            >
                                <Linkedin className="w-5 h-5 group-hover:text-neon transition-colors" />
                            </a>
                            <a
                                href={profile.social.medium}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="p-3 glass glass-hover rounded-full cursor-hover group"
                                aria-label="Medium"
                            >
                                <BookOpen className="w-5 h-5 group-hover:text-neon transition-colors" />
                            </a>
                            <a
                                href={`mailto:${profile.email}`}
                                className="px-6 py-3 bg-neon text-void font-space font-bold rounded-lg hover:bg-cyan transition-all cursor-hover ml-auto"
                            >
                                Contact
                            </a>
                        </div>
                    </div>
                </motion.div>

                {/* RIGHT: Visual Panel */}
                <motion.div
                    className="lg:col-span-7 flex items-center justify-center"
                    initial={{ opacity: 0, x: 50 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.8, ease: 'easeOut', delay: 0.2 }}
                >
                    <div className="relative w-full h-full min-h-[400px] lg:min-h-[600px] rounded-2xl overflow-hidden border border-white/5">
                        {/* Radial Gradient Background */}
                        <div
                            className="absolute inset-0"
                            style={{
                                background: 'radial-gradient(circle at 60% 40%, rgba(0, 240, 255, 0.1) 0%, rgba(204, 255, 0, 0.05) 30%, #050505 70%)'
                            }}
                        />

                        {/* Decorative HUD Elements */}
                        <div className="absolute top-8 right-8 font-mono text-9xl font-bold text-white/5 leading-none">
                            01
                        </div>

                        {/* Grid Lines */}
                        <svg className="absolute inset-0 w-full h-full opacity-10" xmlns="http://www.w3.org/2000/svg">
                            <defs>
                                <pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse">
                                    <path d="M 40 0 L 0 0 0 40" fill="none" stroke="currentColor" strokeWidth="0.5" className="text-neon/30" />
                                </pattern>
                            </defs>
                            <rect width="100%" height="100%" fill="url(#grid)" />
                        </svg>

                        {/* Centered Text */}
                        <div className="absolute inset-0 flex items-center justify-center p-12">
                            <div className="text-center">
                                <motion.p
                                    className="text-2xl lg:text-3xl font-space text-gray-400 leading-relaxed max-w-2xl"
                                    initial={{ opacity: 0, y: 20 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    transition={{ delay: 0.8, duration: 1 }}
                                >
                                    Building <span className="text-neon">intelligent systems</span> at the intersection of{' '}
                                    <span className="text-cyan">simulation</span>, <span className="text-cyan">AI</span>, and{' '}
                                    <span className="text-cyan">real-time engineering</span>.
                                </motion.p>
                            </div>
                        </div>
                    </div>
                </motion.div>
            </div>

            {/* BOTTOM: Tech Marquee */}
            <TechMarquee />
        </section>
    );
};

export default Hero;
