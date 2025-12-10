import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Mail, Github, Linkedin, Send, Radio } from 'lucide-react';
import { profile } from '../../data/profile';
import useAudio from '../../hooks/useAudio';

const PitWall = ({ isOpen, onClose }) => {
    const { play } = useAudio();
    const [connectionStatus, setConnectionStatus] = useState('ESTABLISHING CONNECTION...');
    const [formData, setFormData] = useState({ subject: '', message: '' });

    useEffect(() => {
        if (isOpen) {
            const timer = setTimeout(() => setConnectionStatus('CHANNEL OPEN'), 1000);
            return () => clearTimeout(timer);
        } else {
            setConnectionStatus('ESTABLISHING CONNECTION...');
        }
    }, [isOpen]);

    const handleClose = () => {
        play('click');
        onClose();
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        const mailtoLink = `mailto:${profile.email}?subject=${encodeURIComponent(formData.subject)}&body=${encodeURIComponent(formData.message)}`;
        window.location.href = mailtoLink;
        play('click');
    };

    const quickComms = [
        {
            label: 'Email',
            icon: Mail,
            action: () => {
                window.location.href = `mailto:${profile.email}`;
                play('click');
            },
        },
        {
            label: 'LinkedIn',
            icon: Linkedin,
            action: () => {
                window.open(profile.social.linkedin, '_blank');
                play('click');
            },
        },
        {
            label: 'GitHub',
            icon: Github,
            action: () => {
                window.open(profile.social.github, '_blank');
                play('click');
            },
        },
    ];

    return (
        <AnimatePresence>
            {isOpen && (
                <>
                    <motion.div
                        className="fixed inset-0 bg-black/70 backdrop-blur-sm z-[55]"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        onClick={handleClose}
                    />

                    <motion.div
                        className="fixed bottom-0 left-0 right-0 h-[70vh] md:h-[60vh] bg-void/95 backdrop-blur-2xl border-t border-neon/30 z-[60] overflow-y-auto custom-scrollbar"
                        initial={{ y: '100%' }}
                        animate={{ y: 0 }}
                        exit={{ y: '100%' }}
                        transition={{ type: 'spring', stiffness: 300, damping: 30 }}
                        onClick={(e) => e.stopPropagation()}
                    >
                        <div className="absolute inset-0 opacity-5 pointer-events-none overflow-hidden">
                            <svg className="w-full h-full" xmlns="http://www.w3.org/2000/svg">
                                <defs>
                                    <pattern id="wave" x="0" y="0" width="100" height="100" patternUnits="userSpaceOnUse">
                                        <path d="M 0,50 Q 25,20 50,50 T 100,50" fill="none" stroke="currentColor" strokeWidth="1" className="text-neon" />
                                    </pattern>
                                </defs>
                                <rect width="100%" height="100%" fill="url(#wave)" />
                            </svg>
                        </div>

                        <div className="sticky top-0 bg-void/90 backdrop-blur-md border-b border-neon/20 p-6 z-10">
                            <div className="flex items-center justify-between mb-4">
                                <div className="flex items-center gap-3">
                                    <Radio className="w-6 h-6 text-neon animate-pulse" />
                                    <div>
                                        <div className="font-mono text-xs text-neon uppercase tracking-wider">{connectionStatus}</div>
                                        <h2 className="text-2xl font-space font-bold">PIT WALL</h2>
                                    </div>
                                </div>
                                <button onClick={handleClose} className="p-2 hover:bg-white/10 rounded-lg transition-colors cursor-hover" aria-label="Close">
                                    <X className="w-6 h-6" />
                                </button>
                            </div>
                            <p className="text-gray-400 text-sm">Open a secure channel for collaboration, inquiries, or just to say hi.</p>
                        </div>

                        <div className="p-6">
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-5xl mx-auto">
                                <div>
                                    <h3 className="text-sm font-mono text-gray-500 uppercase mb-4">Quick Comms</h3>
                                    <div className="grid grid-cols-1 gap-3">
                                        {quickComms.map((comm) => {
                                            const Icon = comm.icon;
                                            return (
                                                <motion.button
                                                    key={comm.label}
                                                    onClick={comm.action}
                                                    className="group relative p-6 bg-white/5 hover:bg-neon/20 border border-white/10 hover:border-neon rounded-lg transition-all cursor-hover"
                                                    whileHover={{ scale: 1.02 }}
                                                    whileTap={{ scale: 0.98 }}
                                                >
                                                    <div className="flex items-center gap-4">
                                                        <div className="p-3 bg-neon/10 group-hover:bg-neon group-hover:text-void rounded-lg transition-colors">
                                                            <Icon className="w-6 h-6" />
                                                        </div>
                                                        <div className="text-left">
                                                            <div className="font-space font-bold text-lg">{comm.label}</div>
                                                            <div className="text-sm text-gray-500 group-hover:text-gray-300 transition-colors">Immediate channel</div>
                                                        </div>
                                                    </div>
                                                </motion.button>
                                            );
                                        })}
                                    </div>
                                </div>

                                <div>
                                    <h3 className="text-sm font-mono text-gray-500 uppercase mb-4">Direct Transmission</h3>
                                    <form onSubmit={handleSubmit} className="space-y-4">
                                        <div>
                                            <div className="flex items-center gap-2 text-neon font-mono text-sm mb-2">
                                                <span>&gt;</span>
                                                <span>SUBJECT</span>
                                            </div>
                                            <input
                                                type="text"
                                                value={formData.subject}
                                                onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                                                placeholder="Enter subject..."
                                                className="w-full bg-white/5 border border-white/10 focus:border-neon rounded-lg px-4 py-3 outline-none transition-colors font-mono text-sm"
                                                required
                                            />
                                        </div>

                                        <div>
                                            <div className="flex items-center gap-2 text-neon font-mono text-sm mb-2">
                                                <span>&gt;</span>
                                                <span>MESSAGE</span>
                                            </div>
                                            <textarea
                                                value={formData.message}
                                                onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                                                placeholder="Type your message..."
                                                rows={6}
                                                className="w-full bg-white/5 border border-white/10 focus:border-neon rounded-lg px-4 py-3 outline-none transition-colors font-mono text-sm resize-none"
                                                required
                                            />
                                        </div>

                                        <button type="submit" className="w-full relative group overflow-hidden bg-neon text-void hover:bg-cyan font-space font-bold py-4 rounded-lg transition-all cursor-hover">
                                            <div className="absolute bottom-0 left-0 right-0 h-2 bg-gradient-to-r from-transparent via-void/20 to-transparent" />
                                            <div className="flex items-center justify-center gap-2">
                                                <Send className="w-5 h-5" />
                                                <span>LAUNCH TRANSMISSION</span>
                                            </div>
                                        </button>
                                    </form>
                                </div>
                            </div>
                        </div>
                    </motion.div>
                </>
            )}
        </AnimatePresence>
    );
};

export default PitWall;
