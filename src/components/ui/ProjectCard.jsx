import { motion } from 'framer-motion';
import { ExternalLink } from 'lucide-react';
import ProjectThumbnail from '../ui/ProjectThumbnail';

/**
 * ProjectCard - Individual project card for Bento Grid
 */
const ProjectCard = ({ project, onClick }) => {
    return (
        <motion.div
            className="relative bg-carbon rounded-xl overflow-hidden border border-white/5 hover:border-neon/50 transition-all duration-300 cursor-hover group"
            whileHover={{ y: -4 }}
            onClick={() => onClick(project)}
        >
            {/* Thumbnail */}
            <ProjectThumbnail
                src={project.image}
                title={project.title}
            />

            {/* Content */}
            <div className="p-6">
                {/* Category Badge */}
                <span className="inline-block px-3 py-1 text-xs font-space text-neon bg-neon/10 rounded-full mb-3">
                    {project.category}
                </span>

                {/* Title */}
                <h3 className="text-xl font-space font-bold mb-2 group-hover:text-neon transition-colors">
                    {project.title}
                </h3>

                {/* Description */}
                <p className="text-gray-400 text-sm mb-4 line-clamp-2">
                    {project.description}
                </p>

                {/* Tech Stack Pills */}
                <div className="flex flex-wrap gap-2">
                    {project.tech.slice(0, 4).map((tech, index) => (
                        <span
                            key={index}
                            className="text-xs bg-white/5 px-2 py-1 rounded-full text-gray-500"
                        >
                            {tech}
                        </span>
                    ))}
                    {project.tech.length > 4 && (
                        <span className="text-xs text-gray-600">+{project.tech.length - 4}</span>
                    )}
                </div>
            </div>

            {/* External Link Icon on Hover */}
            <motion.div
                className="absolute top-4 right-4 p-2 bg-void/80 backdrop-blur-sm rounded-full opacity-0 group-hover:opacity-100 transition-opacity"
                whileHover={{ scale: 1.1 }}
            >
                <ExternalLink className="w-4 h-4 text-neon" />
            </motion.div>
        </motion.div>
    );
};

export default ProjectCard;
