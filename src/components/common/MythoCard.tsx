import type { FC, ReactNode, MouseEvent, CSSProperties } from 'react';
import TiltCard from './TiltCard';
import { useMantra } from '../mythos/MantraSystem';
import './MythoCard.css';

interface MythoCardProps {
    children: ReactNode;
    className?: string;
    delay?: number;
}

const MythoCard: FC<MythoCardProps> = ({ children, className = '', delay = 0 }) => {
    const { playHover } = useMantra();

    const handleMouseMove = (e: MouseEvent<HTMLDivElement>) => {
        const rect = e.currentTarget.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        e.currentTarget.style.setProperty('--mouse-x', `${x}px`);
        e.currentTarget.style.setProperty('--mouse-y', `${y}px`);
    };

    return (
        <TiltCard className={`mytho-card-wrapper ${className}`}>
            <div
                className="mytho-card"
                style={{ animationDelay: `${delay}s` } as CSSProperties}
                onMouseMove={handleMouseMove}
                onMouseEnter={() => playHover()}
            >
                <div className="energy-veins"></div>
                <div className="mytho-content">
                    {children}
                </div>
                <div className="corner-decor top-left"></div>
                <div className="corner-decor top-right"></div>
                <div className="corner-decor bottom-left"></div>
                <div className="corner-decor bottom-right"></div>
            </div>
        </TiltCard>
    );
};

export default MythoCard;
