/**
 * useAudio - Custom hook for playing UI sounds
 * Adds subtle audio feedback to interactions
 */

// Base64 encoded minimal audio for testing (silent 0.1s beep)
const SOUNDS = {
    hover: 'data:audio/wav;base64,UklGRiQAAABXQVZFZm10IBAAAAABAAEAQB8AAEAfAAABAAgAZGF0YQAAAAA=',
    click: 'data:audio/wav;base64,UklGRiQAAABXQVZFZm10IBAAAAABAAEAQB8AAEAfAAABAAgAZGF0YQAAAAA=',
    open: 'data:audio/wav;base64,UklGRiQAAABXQVZFZm10IBAAAAABAAEAQB8AAEAfAAABAAgAZGF0YQAAAAA=',
};

const useAudio = () => {
    const play = (type) => {
        try {
            const soundUrl = SOUNDS[type];
            if (!soundUrl) {
                console.warn(`Sound type "${type}" not found`);
                return;
            }

            // Create new Audio instance
            const audio = new Audio(soundUrl);

            // Set low volume for subtlety
            audio.volume = 0.2;

            // Random pitch variation (0.9 to 1.1) to avoid robotic repetition
            audio.playbackRate = 0.9 + Math.random() * 0.2;

            // Play without awaiting (fire and forget)
            audio.play().catch((error) => {
                // Silently fail if audio is blocked by browser
                console.debug('Audio playback blocked:', error);
            });
        } catch (error) {
            console.debug('Audio error:', error);
        }
    };

    return { play };
};

export default useAudio;
