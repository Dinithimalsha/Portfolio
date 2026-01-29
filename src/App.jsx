import { useState } from 'react';
import { Analytics } from '@vercel/analytics/react';
import SmoothScroll from './components/layout/SmoothScroll';
import Navbar from './components/layout/Navbar';
import Footer from './components/layout/Footer';
import CustomCursor from './components/ui/CustomCursor';
import CommandPalette from './components/ui/CommandPalette';
import OperatorDossier from './components/overlays/OperatorDossier';
import PitWall from './components/overlays/PitWall';
import Hero from './components/sections/Hero';
import ThoughtStream from './components/sections/ThoughtStream';
import Work from './components/sections/Work';

function App() {
    const [isAboutOpen, setIsAboutOpen] = useState(false);
    const [isContactOpen, setIsContactOpen] = useState(false);

    return (
        <>
            {/* Global Command Palette (Cmd+K / Ctrl+K) */}
            <CommandPalette />

            {/* HUD Overlays */}
            <OperatorDossier isOpen={isAboutOpen} onClose={() => setIsAboutOpen(false)} />
            <PitWall isOpen={isContactOpen} onClose={() => setIsContactOpen(false)} />

            {/* Custom Cursor */}
            <CustomCursor />

            <SmoothScroll>
                {/* Navigation */}
                <Navbar
                    onAboutClick={() => setIsAboutOpen(true)}
                    onContactClick={() => setIsContactOpen(true)}
                />

                {/* Film Grain Noise Overlay */}
                <div className="noise-overlay" />

                {/* Hero Section - Identity HUD */}
                <Hero />

                {/* Thought Stream - Blog/Articles */}
                <ThoughtStream />

                {/* Work Section */}
                <Work />

                {/* Footer */}
                <Footer />
            </SmoothScroll>

            {/* Vercel Web Analytics */}
            <Analytics />
        </>
    );
}

export default App;
