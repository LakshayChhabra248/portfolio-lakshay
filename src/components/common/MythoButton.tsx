import React, { useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import './MythoButton.css';

interface MythoButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
    children: React.ReactNode;
    href?: string;
    to?: string;
    variant?: 'primary' | 'secondary' | 'ghost';
    target?: string;
    rel?: string;
}

const MythoButton: React.FC<MythoButtonProps> = ({
    children,
    onClick,
    href,
    to,
    className = '',
    variant = 'primary',
    style,
    ...rest
}) => {
    const btnRef = useRef<HTMLElement>(null);
    const [xy, setXY] = useState({ x: 0, y: 0 });

    const handleMouseMove = (e: React.MouseEvent<HTMLElement>) => {
        if (!btnRef.current) return;
        const rect = btnRef.current.getBoundingClientRect();
        setXY({
            x: e.clientX - rect.left,
            y: e.clientY - rect.top
        });
        if (rest.onMouseMove) rest.onMouseMove(e as any);
    };

    const combinedStyle = {
        '--x': `${xy.x}px`,
        '--y': `${xy.y}px`,
        ...style
    } as React.CSSProperties;

    const content = (
        <>
            <span className="mb-glow-spot"></span>
            <span className="mb-content">{children}</span>
            <span className="mb-border"></span>
        </>
    );

    const commonProps = {
        className: `mytho-btn ${variant} ${className}`,
        onMouseMove: handleMouseMove,
        style: combinedStyle,
    };

    if (to) {
        return (
            <Link to={to} ref={btnRef as any} {...commonProps as any}>
                {content}
            </Link>
        );
    }

    if (href) {
        return (
            <a href={href} ref={btnRef as any} {...commonProps as any} target={rest.target} rel={rest.rel}>
                {content}
            </a>
        );
    }

    return (
        <button ref={btnRef as any} {...commonProps as any} onClick={onClick} {...rest}>
            {content}
        </button>
    );
};

export default MythoButton;
