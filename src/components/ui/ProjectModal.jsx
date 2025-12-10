import { motion, AnimatePresence } from 'framer-motion';
import { X, ExternalLink, Github } from 'lucide-react';
import ProjectThumbnail from './ProjectThumbnail';

/**
 * ProjectModal - Full-screen modal with project details
 * Slides up from bottom with glassmorphism design
 */
const ProjectModal = ({ project, onClose }) => {
    if (!project) return null;

    return (
        <AnimatePresence>
            <motion.div
                className="fixed inset-0 bg-black/90 backdrop-blur-md z-50 flex items-center justify-center p-6"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                onClick={onClose}
            >
                {/* Modal Content */}
                <motion.div
                    className="relative w-full max-w-6xl max-h-[90vh] bg-carbon border border-white/10 rounded-2xl overflow-hidden"
                    initial={{ y: '100%', opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    exit={{ y: '100%', opacity: 0 }}
                    transition={{ type: 'spring', stiffness: 300, damping: 30 }}
                    onClick={(e) => e.stopPropagation()}
                >
                    {/* Close Button */}
                    <button
                        onClick={onClose}
                        className="absolute top-6 right-6 p-3 bg-void/80 backdrop-blur-sm rounded-full hover:bg-neon hover:text-void transition-all z-10 cursor-hover"
                        aria-label="Close modal"
                    >
                        <X className="w-6 h-6" />
                    </button>

                    <div className="grid md:grid-cols-2 gap-0 h-full">
                        {/* Left: Large Thumbnail */}
                        <div className="relative h-64 md:h-full">
                            <ProjectThumbnail
                                src={project.image}
                                title={project.title}
                                className="h-full"
                            />
                        </div>

                        {/* Right: Project Details */}
                        <div className="p-8 md:p-12 overflow-y-auto custom-scrollbar">
                            {/* Category Badge */}
                            <span className="inline-block px-3 py-1 text-sm font-space text-neon bg-neon/10 rounded-full mb-4">
                                {project.category}
                            </span>

                            {/* Title */}
                            <h2 className="text-4xl md:text-5xl font-space font-bold tracking-tighter mb-4">
                                {project.title}
                            </h2>

                            {/* Short Description */}
                            <p className="text-lg text-gray-300 mb-6">
                                {project.description}
                            </p>

                            {/* Long Description */}
                            <div className="mb-8">
                                <h3 className="text-xl font-space font-bold mb-3">Overview</h3>
                                <p className="text-gray-400 leading-relaxed">
                                    {project.longDescription}
                                </p>
                            </div>

                            {/* Tech Stack */}
                            <div className="mb-8">
                                <h3 className="text-xl font-space font-bold mb-3">Technologies</h3>
                                <div className="flex flex-wrap gap-2">
                                    {project.tech.map((tech, index) => (
                                        <span
                                            key={index}
                                            className="px-4 py-2 bg-white/5 border border-white/10 rounded-lg text-sm hover:border-neon/50 transition-colors"
                                        >
                                            {tech}
                                        </span>
                                    ))}
                                </div>
                            </div>

                            {/* Links */}
                            <div className="flex gap-4">
                                {project.links.demo && project.links.demo !== '#' && (
                                    <a
                                        href={project.links.demo}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="flex items-center gap-2 px-6 py-3 bg-neon text-void font-space font-bold rounded-lg hover:bg-cyan transition-all cursor-hover"
                                    >
                                        <ExternalLink className="w-5 h-5" />
                                        View Project
                                    </a>
                                )}
                                {project.links.repo && project.links.repo !== '#' && (
                                    <a
                                        href={project.links.repo}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="flex items-center gap-2 px-6 py-3 glass glass-hover rounded-lg font-space cursor-hover"
                                    >
                                        <Github className="w-5 h-5" />
                                        GitHub
                                    </a>
                                )}
                            </div>
                        </div>
                    </div>
                </motion.div>
            </motion.div>
        </AnimatePresence>
    );
};

export default ProjectModal;
