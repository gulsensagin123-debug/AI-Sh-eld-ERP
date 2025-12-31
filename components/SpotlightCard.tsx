import React, { useRef, useState, useEffect } from 'react';

interface SpotlightCardProps {
    children?: React.ReactNode;
    className?: string;
    spotlightColor?: string;
    spotlightRadius?: number;
    enableStars?: boolean;
    enableSpotlight?: boolean;
    enableBorderGlow?: boolean;
    particleCount?: number;
    clickEffect?: boolean;
}

const SpotlightCard: React.FC<SpotlightCardProps> = ({
    children,
    className = "",
    spotlightColor = "rgba(132, 0, 255, 0.25)",
    spotlightRadius = 300,
    enableStars = true,
    enableSpotlight = true,
    enableBorderGlow = true,
    particleCount = 12,
    clickEffect = true
}) => {
    const divRef = useRef<HTMLDivElement>(null);
    const [position, setPosition] = useState({ x: 0, y: 0 });
    const [opacity, setOpacity] = useState(0);

    const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
        if (!divRef.current || !enableSpotlight) return;

        const div = divRef.current;
        const rect = div.getBoundingClientRect();

        setPosition({ x: e.clientX - rect.left, y: e.clientY - rect.top });
        setOpacity(1);
    };

    const handleMouseEnter = () => {
        setOpacity(1);
    };

    const handleMouseLeave = () => {
        setOpacity(0);
    };

    return (
        <div
            ref={divRef}
            onMouseMove={handleMouseMove}
            onMouseEnter={handleMouseEnter}
            onMouseLeave={handleMouseLeave}
            className={`relative overflow-hidden rounded-xl border border-white/10 bg-slate-900/50 ${className}`}
        >
            {/* Spotlight Effect */}
            {enableSpotlight && (
                <div
                    className="pointer-events-none absolute -inset-px opacity-0 transition duration-300"
                    style={{
                        opacity,
                        background: `radial-gradient(${spotlightRadius}px circle at ${position.x}px ${position.y}px, ${spotlightColor}, transparent 80%)`,
                    }}
                />
            )}

            {/* Border Glow */}
            {enableBorderGlow && (
                <div
                    className="pointer-events-none absolute -inset-px opacity-0 transition duration-300"
                    style={{
                        opacity,
                        background: `radial-gradient(${spotlightRadius}px circle at ${position.x}px ${position.y}px, ${spotlightColor}, transparent 40%)`,
                        zIndex: 10
                    }}
                />
            )}

            {/* Stars Effect (Simplified for performance) */}
            {enableStars && opacity > 0 && (
                <div className="pointer-events-none absolute inset-0 z-0">
                    {Array.from({ length: particleCount }).map((_, i) => (
                        <div
                            key={i}
                            className="absolute bg-white rounded-full animate-pulse"
                            style={{
                                left: `${Math.random() * 100}%`,
                                top: `${Math.random() * 100}%`,
                                width: `${Math.random() * 2 + 1}px`,
                                height: `${Math.random() * 2 + 1}px`,
                                opacity: Math.random() * 0.5 + 0.2,
                                animationDuration: `${Math.random() * 2 + 1}s`
                            }}
                        />
                    ))}
                </div>
            )}

            <div className="relative z-20 h-full">
                {children}
            </div>
        </div>
    );
};

export default SpotlightCard;
