import type { FC } from 'react';
import './HolographicText.css';

interface HolographicTextProps {
    text: string;
    className?: string;
}

const HolographicText: FC<HolographicTextProps> = ({ text, className = '' }) => {
    return (
        <div className={`holographic-container ${className}`}>
            <span className="holo-text" data-text={text}>
                {text}
            </span>
        </div>
    );
};

export default HolographicText;
