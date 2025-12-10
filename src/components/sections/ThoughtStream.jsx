import { motion } from 'framer-motion';
import { ArrowRight, ExternalLink } from 'lucide-react';
import { articles } from '../../data/articles';

/**
 * ThoughtStream - Engineering Logs / Blog Section
 * Displays Medium articles styled as data logs
 */
const ThoughtStream = () => {
    const containerVariants = {
        hidden: { opacity: 0 },
        visible: {
            opacity: 1,
            transition: {
                staggerChildren: 0.1,
            },
        },
    };

    const itemVariants = {
        hidden: { opacity: 0, x: -20 },
        visible: {
            opacity: 1,
            x: 0,
            transition: {
                duration: 0.5,
            },
        },
    };

    const handleArticleClick = (link) => {
        window.open(link, '_blank', 'noopener,noreferrer');
    };

    return (
        <section id="blog" className="relative py-24 px-6">
            <div className="max-w-6xl mx-auto">
                {/* Section Header */}
                <motion.div
                    className="mb-16"
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: '-100px' }}
                    transition={{ duration: 0.6 }}
                >
                    <div className="flex items-center gap-4 mb-4">
                        <div className="w-2 h-2 rounded-full bg-neon animate-pulse" />
                        <span className="font-mono text-sm text-neon uppercase tracking-wider">
                            Engineering Logs
                        </span>
                    </div>
                    <h2 className="text-5xl md:text-6xl font-space font-bold tracking-tighter mb-4">
                        Thought <span className="text-gradient-neon">Stream</span>
                    </h2>
                    <p className="text-xl text-gray-400 max-w-2xl">
                        Reflections on AI, Simulation, F1 Strategy, and Human-Computer Integration
                    </p>
                </motion.div>

                {/* Articles List */}
                <motion.div
                    variants={containerVariants}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, margin: '-100px' }}
                    className="space-y-0 px-6"
                >
                    {articles.map((article) => (
                        <motion.div
                            key={article.id}
                            variants={itemVariants}
                            onClick={() => handleArticleClick(article.link)}
                            className="group flex flex-col md:flex-row items-start md:items-center justify-between py-6 px-6 border-b border-white/5 hover:bg-white/5 hover:border-white/10 rounded-lg transition-all cursor-hover cursor-pointer -mx-6"
                        >
                            {/* Left: Date */}
                            <div className="flex-shrink-0 mb-4 md:mb-0 md:w-32">
                                <time className="font-mono text-sm text-neon">
                                    {new Date(article.date).getFullYear()}.
                                    {String(new Date(article.date).getMonth() + 1).padStart(2, '0')}.
                                    {String(new Date(article.date).getDate()).padStart(2, '0')}
                                </time>
                                <p className="font-mono text-xs text-gray-600 mt-1">
                                    {article.readTime}
                                </p>
                            </div>

                            {/* Middle: Title & Excerpt */}
                            <div className="flex-1 md:px-8">
                                <h3 className="text-2xl font-space font-bold mb-2 group-hover:translate-x-2 group-hover:text-white transition-all duration-300">
                                    {article.title}
                                </h3>
                                {article.subtitle && (
                                    <p className="text-gray-500 text-sm mb-3">
                                        {article.subtitle}
                                    </p>
                                )}
                                <p className="text-gray-400 leading-relaxed mb-4">
                                    {article.excerpt}
                                </p>
                                {/* Tags */}
                                <div className="flex flex-wrap gap-2">
                                    {article.tags.map((tag) => (
                                        <span
                                            key={tag}
                                            className="px-2 py-1 bg-white/5 border border-white/5 rounded text-xs text-gray-600 font-mono"
                                        >
                                            {tag}
                                        </span>
                                    ))}
                                </div>
                            </div>

                            {/* Right: Action */}
                            <div className="flex-shrink-0 mt-4 md:mt-0">
                                <div className="flex items-center gap-2 text-gray-600 group-hover:text-neon transition-colors">
                                    <span className="font-mono text-sm hidden md:inline">
                                        READ PROTOCOL
                                    </span>
                                    <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </motion.div>

                {/* View All on Medium Link */}
                <motion.div
                    className="mt-12 text-center"
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.5 }}
                >
                    <a
                        href="https://medium.com/@dinith-imalsha"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 px-6 py-3 glass glass-hover rounded-lg font-space cursor-hover group"
                    >
                        <ExternalLink className="w-5 h-5 group-hover:text-neon transition-colors" />
                        <span>View All on Medium</span>
                    </a>
                </motion.div>
            </div>
        </section>
    );
};

export default ThoughtStream;
