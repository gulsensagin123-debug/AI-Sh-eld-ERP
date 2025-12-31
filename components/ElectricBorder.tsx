import React, { useRef } from 'react';

interface ElectricBorderProps {
    children?: React.ReactNode;
    color?: string;
    speed?: number; // Animation speed multiplier
    chaos?: number; // Turbulence frequency
    thickness?: number; // Border thickness
    style?: React.CSSProperties;
    className?: string;
}

const ElectricBorder: React.FC<ElectricBorderProps> = ({
    children,
    color = '#00f2ff',
    speed = 1,
    chaos = 0.5,
    thickness = 2,
    style = {},
    className = '',
}) => {
    const id = useRef(`electric-border-${Math.random().toString(36).substr(2, 9)}`).current;

    return (
        <div
            className={`relative ${className}`}
            style={{
                ...style,
                position: 'relative',
                display: 'inline-block', // Or block, depending on usage
                padding: thickness + 2 // Space for border
            }}
        >
            {/* SVG for the filter */}
            <svg width="0" height="0" className="absolute">
                <filter id={id}>
                    <feTurbulence
                        type="fractalNoise"
                        baseFrequency={chaos}
                        numOctaves="3"
                        stitchTiles="stitch"
                        result="noise"
                    >
                        <animate
                            attributeName="baseFrequency"
                            values={`${chaos};${chaos * 0.5};${chaos}`}
                            dur={`${5 / speed}s`}
                            repeatCount="indefinite"
                        />
                    </feTurbulence>
                    <feDisplacementMap
                        in="SourceGraphic"
                        in2="noise"
                        scale={thickness * 3}
                    />
                </filter>
            </svg>

            {/* The Border Layer */}
            <div
                className="absolute inset-0 z-0 pointer-events-none"
                style={{
                    border: `${thickness}px solid ${color}`,
                    borderRadius: (style.borderRadius as string | number) || 'inherit',
                    filter: `url(#${id}) drop-shadow(0 0 5px ${color})`,
                    opacity: 0.8,
                }}
            />

            {/* Optional Inner Glow Layer */}
            <div
                className="absolute inset-0 z-0 pointer-events-none"
                style={{
                    border: `${thickness}px solid ${color}`,
                    borderRadius: (style.borderRadius as string | number) || 'inherit',
                    opacity: 0.3,
                    filter: `blur(${thickness}px)`
                }}
            />

            {/* Content */}
            <div className="relative z-10 w-full h-full">
                {children}
            </div>
        </div>
    );
};

export default ElectricBorder;
