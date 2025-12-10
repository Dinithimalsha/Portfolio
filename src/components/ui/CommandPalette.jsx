import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, ArrowRight, Zap, Mail, Code, FileText } from 'lucide-react';
import { profile } from '../../data/profile';

/**
 * CommandPalette - Cmd+K / Ctrl+K command menu
 * Premium "hacker" feature for power users
 */
const CommandPalette = () => {
    const [isOpen, setIsOpen] = useState(false);
    const [searchQuery, setSearchQuery] = useState('');
    const [selectedIndex, setSelectedIndex] = useState(0);

    // Command options
    const commands = [
        {
            id: 'work',
            label: 'View Projects',
            description: 'Browse engineering portfolio',
            icon: Code,
            action: () => {
                document.getElementById('work')?.scrollIntoView({ behavior: 'smooth' });
                setIsOpen(false);
            },
        },
        {
            id: 'blog',
            label: 'Read Engineering Logs',
            description: 'Thought stream & articles',
            icon: FileText,
            action: () => {
                document.getElementById('blog')?.scrollIntoView({ behavior: 'smooth' });
                setIsOpen(false);
            },
        },
        {
            id: 'email',
            label: 'Copy Email',
            description: profile.email,
            icon: Mail,
            action: () => {
                navigator.clipboard.writeText(profile.email);
                setIsOpen(false);
                // Optional: Show toast notification
            },
        },
        {
            id: 'status',
            label: 'System Status',
            description: 'All systems operational',
            icon: Zap,
            action: () => {
                alert(`🟢 ${profile.status}\n\n"The only way to write good code is to write tons of shitty code first."\n- Rich Hickey`);
                setIsOpen(false);
            },
        },
    ];

    // Filter commands based on search
    const filteredCommands = commands.filter((cmd) =>
        cmd.label.toLowerCase().includes(searchQuery.toLowerCase()) ||
        cmd.description.toLowerCase().includes(searchQuery.toLowerCase())
    );

    // Listen for Cmd+K / Ctrl+K
    useEffect(() => {
        const handleKeyDown = (e) => {
            if ((e.metaKey || e.ctrlKey) && e.key === 'k') {
                e.preventDefault();
                setIsOpen((prev) => !prev);
                setSearchQuery('');
                setSelectedIndex(0);
            }

            if (!isOpen) return;

            // ESC to close
            if (e.key === 'Escape') {
                setIsOpen(false);
            }

            // Arrow navigation
            if (e.key === 'ArrowDown') {
                e.preventDefault();
                setSelectedIndex((prev) => (prev + 1) % filteredCommands.length);
            }

            if (e.key === 'ArrowUp') {
                e.preventDefault();
                setSelectedIndex((prev) => (prev - 1 + filteredCommands.length) % filteredCommands.length);
            }

            // Enter to execute
            if (e.key === 'Enter' && filteredCommands[selectedIndex]) {
                e.preventDefault();
                filteredCommands[selectedIndex].action();
            }
        };

        window.addEventListener('keydown', handleKeyDown);
        return () => window.removeEventListener('keydown', handleKeyDown);
    }, [isOpen, selectedIndex, filteredCommands]);

    return (
        <AnimatePresence>
            {isOpen && (
                <motion.div
                    className="fixed inset-0 z-[100] flex items-start justify-center pt-[20vh] px-4"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    onClick={() => setIsOpen(false)}
                >
                    {/* Backdrop */}
                    <div className="absolute inset-0 bg-void/90 backdrop-blur-md" />

                    {/* Modal */}
                    <motion.div
                        className="relative w-full max-w-lg bg-carbon border border-white/10 shadow-2xl rounded-xl overflow-hidden"
                        initial={{ scale: 0.95, y: -20 }}
                        animate={{ scale: 1, y: 0 }}
                        exit={{ scale: 0.95, y: -20 }}
                        transition={{ type: 'spring', stiffness: 300, damping: 30 }}
                        onClick={(e) => e.stopPropagation()}
                    >
                        {/* Search Input */}
                        <div className="flex items-center gap-3 px-4 py-4 border-b border-white/10">
                            <Search className="w-5 h-5 text-gray-600" />
                            <input
                                type="text"
                                placeholder="Type a command or search..."
                                className="flex-1 bg-transparent text-xl outline-none placeholder-gray-600"
                                value={searchQuery}
                                onChange={(e) => {
                                    setSearchQuery(e.target.value);
                                    setSelectedIndex(0);
                                }}
                                autoFocus
                            />
                            <kbd className="px-2 py-1 bg-white/5 rounded text-xs font-mono text-gray-600">
                                ESC
                            </kbd>
                        </div>

                        {/* Commands List */}
                        <div className="max-h-[400px] overflow-y-auto custom-scrollbar">
                            {filteredCommands.length === 0 ? (
                                <div className="px-4 py-12 text-center text-gray-600">
                                    <p>No commands found</p>
                                </div>
                            ) : (
                                filteredCommands.map((command, index) => {
                                    const Icon = command.icon;
                                    const isSelected = index === selectedIndex;

                                    return (
                                        <motion.button
                                            key={command.id}
                                            className={`w-full flex items-center gap-4 px-4 py-4 transition-colors cursor-hover ${isSelected ? 'bg-white/10' : 'hover:bg-white/5'
                                                }`}
                                            onClick={command.action}
                                            onMouseEnter={() => setSelectedIndex(index)}
                                            whileHover={{ x: 4 }}
                                        >
                                            <div className={`p-2 rounded-lg ${isSelected ? 'bg-neon text-void' : 'bg-white/5 text-gray-600'}`}>
                                                <Icon className="w-5 h-5" />
                                            </div>
                                            <div className="flex-1 text-left">
                                                <p className={`font-medium ${isSelected ? 'text-white' : 'text-gray-300'}`}>
                                                    {command.label}
                                                </p>
                                                <p className="text-sm text-gray-600">
                                                    {command.description}
                                                </p>
                                            </div>
                                            {isSelected && (
                                                <ArrowRight className="w-5 h-5 text-neon" />
                                            )}
                                        </motion.button>
                                    );
                                })
                            )}
                        </div>

                        {/* Footer Hint */}
                        <div className="px-4 py-3 border-t border-white/10 flex items-center justify-between bg-white/5">
                            <div className="flex items-center gap-4 text-xs text-gray-600 font-mono">
                                <span className="flex items-center gap-1">
                                    <kbd className="px-1.5 py-0.5 bg-white/10 rounded">↑↓</kbd> Navigate
                                </span>
                                <span className="flex items-center gap-1">
                                    <kbd className="px-1.5 py-0.5 bg-white/10 rounded">⏎</kbd> Select
                                </span>
                            </div>
                            <span className="text-xs text-gray-700 font-mono">
                                Neural Command v1.0
                            </span>
                        </div>
                    </motion.div>
                </motion.div>
            )}
        </AnimatePresence>
    );
};

export default CommandPalette;
