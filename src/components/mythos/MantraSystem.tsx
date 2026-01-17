import { createContext, useContext, useEffect, useRef, useState } from 'react';
import type { FC, ReactNode } from 'react';

interface MantraContextType {
    playHover: () => void;
    playClick: () => void;
    toggleMute: () => void;
    isMuted: boolean;
}

const MantraContext = createContext<MantraContextType | undefined>(undefined);

export const MantraProvider: FC<{ children: ReactNode }> = ({ children }) => {
    const [isMuted, setIsMuted] = useState(false);
    const audioCtxRef = useRef<AudioContext | null>(null);

    useEffect(() => {
        // Initialize Audio Context on user interaction (handled lazily)
        return () => {
            if (audioCtxRef.current) {
                audioCtxRef.current.close();
            }
        };
    }, []);

    const getAudioContext = () => {
        if (!audioCtxRef.current) {
            audioCtxRef.current = new (window.AudioContext || (window as any).webkitAudioContext)();
        }
        return audioCtxRef.current;
    };

    const playTone = (freq: number, type: 'sine' | 'square' | 'triangle', duration: number, gainVal: number) => {
        if (isMuted) return;
        const ctx = getAudioContext();
        if (ctx.state === 'suspended') ctx.resume();

        const osc = ctx.createOscillator();
        const gain = ctx.createGain();

        osc.type = type;
        osc.frequency.setValueAtTime(freq, ctx.currentTime);

        gain.gain.setValueAtTime(gainVal, ctx.currentTime);
        gain.gain.exponentialRampToValueAtTime(0.01, ctx.currentTime + duration);

        osc.connect(gain);
        gain.connect(ctx.destination);

        osc.start();
        osc.stop(ctx.currentTime + duration);
    };

    const playHover = () => {
        // High pitch, short "tech" blip
        playTone(800, 'sine', 0.1, 0.05);
        setTimeout(() => playTone(1200, 'triangle', 0.05, 0.03), 50);
    };

    const playClick = () => {
        // Low pitch "impact"
        playTone(200, 'square', 0.2, 0.1);
        playTone(100, 'sine', 0.4, 0.2);
    };

    const toggleMute = () => setIsMuted(prev => !prev);

    return (
        <MantraContext.Provider value={{ playHover, playClick, toggleMute, isMuted }}>
            {children}
            {/* Global event listeners could be added here, but explicit usage is safer for performance */}
        </MantraContext.Provider>
    );
};

export const useMantra = () => {
    const context = useContext(MantraContext);
    if (!context) {
        throw new Error('useMantra must be used within a MantraProvider');
    }
    return context;
};
