import { Heart, Github, Linkedin, BookOpen } from 'lucide-react';

/**
 * Footer - Clean footer with social links and email CTA
 */
const Footer = () => {
    const currentYear = new Date().getFullYear();

    return (
        <footer className="relative bg-carbon">
            <div className="max-w-7xl mx-auto px-6 py-16">
                {/* Email CTA */}
                <div className="text-center mb-12">
                    <h2 className="text-5xl md:text-7xl font-space font-bold tracking-tighter mb-4">
                        Let's Talk
                    </h2>
                    <a
                        href="mailto:dinithimale@gmail.com"
                        className="text-3xl md:text-5xl font-space text-neon hover:text-cyan transition-colors duration-300 cursor-hover"
                    >
                        dinithimale@gmail.com
                    </a>
                </div>

                {/* Social Links */}
                <div className="flex justify-center gap-6 mb-8">
                    <a
                        href="https://github.com/Dinithimalsha"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="p-3 glass glass-hover rounded-full cursor-hover"
                        aria-label="GitHub"
                    >
                        <Github className="w-6 h-6" />
                    </a>
                    <a
                        href="https://linkedin.com/in/dinith-imalsha-kasthuriarachchi"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="p-3 glass glass-hover rounded-full cursor-hover"
                        aria-label="LinkedIn"
                    >
                        <Linkedin className="w-6 h-6" />
                    </a>
                    <a
                        href="https://medium.com/@dinith-imalsha"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="p-3 glass glass-hover rounded-full cursor-hover"
                        aria-label="Medium"
                    >
                        <BookOpen className="w-6 h-6" />
                    </a>
                </div>

                {/* Copyright */}
                <div className="text-center text-gray-500 text-sm">
                    <p className="flex items-center justify-center gap-2">
                        © {currentYear} Dinith Imalsha. Crafted with <Heart className="w-4 h-4 text-neon" />
                    </p>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
