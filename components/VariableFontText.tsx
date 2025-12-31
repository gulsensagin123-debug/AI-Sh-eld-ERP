
import React, { useRef, useEffect, useState, useMemo } from 'react';

interface VariableFontTextProps {
  text: string;
  fontFamily?: string;
  fontUrl?: string;
  flex?: boolean;
  scale?: boolean;
  alpha?: boolean;
  stroke?: boolean;
  width?: boolean;
  weight?: boolean;
  italic?: boolean;
  textColor?: string;
  strokeColor?: string;
  className?: string;
  minFontSize?: number;
}

const VariableFontText: React.FC<VariableFontTextProps> = ({
  text,
  fontFamily = 'InterVariable',
  fontUrl = 'https://fonts.gstatic.com/s/inter/v13/UcCO3FwrK3iLTeHuS_fvQtMwCp50KnMw2boKoduKmMEVuLyfMZhrib2Bg-4.woff2',
  flex = true,
  scale = false,
  alpha = true,
  stroke = false,
  width = true,
  weight = true,
  italic = true,
  textColor = '#00f2ff',
  strokeColor = '#ffffff',
  className = '',
  minFontSize = 24,
}) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });

  useEffect(() => {
    // Inject @font-face
    const styleId = `variable-font-${fontFamily}`;
    if (!document.getElementById(styleId)) {
      const style = document.createElement('style');
      style.id = styleId;
      style.innerHTML = `
        @font-face {
          font-family: '${fontFamily}';
          src: url('${fontUrl}') format('woff2');
          font-weight: 100 900;
          font-stretch: 75% 125%;
          font-style: oblique 0deg 10deg;
        }
      `;
      document.head.appendChild(style);
    }
  }, [fontFamily, fontUrl]);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setMousePos({ x: e.clientX, y: e.clientY });
    };
    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  const characters = useMemo(() => text.split(''), [text]);

  return (
    <div 
      ref={containerRef}
      className={`relative select-none pointer-events-none ${flex ? 'flex justify-center items-center' : ''} ${className}`}
      style={{ 
        fontFamily: `'${fontFamily}', sans-serif`,
        color: textColor,
        fontSize: `${minFontSize}px`,
        WebkitTextStroke: stroke ? `1px ${strokeColor}` : 'none'
      }}
    >
      {characters.map((char, i) => {
        const charRef = useRef<HTMLSpanElement>(null);
        const [settings, setSettings] = useState('');
        const [charAlpha, setCharAlpha] = useState(1);

        useEffect(() => {
          const update = () => {
            if (!charRef.current) return;
            const rect = charRef.current.getBoundingClientRect();
            const charX = rect.left + rect.width / 2;
            const charY = rect.top + rect.height / 2;
            
            const dx = mousePos.x - charX;
            const dy = mousePos.y - charY;
            const dist = Math.sqrt(dx * dx + dy * dy);
            
            const maxDist = 400;
            const power = Math.max(0, 1 - dist / maxDist);
            
            const wght = weight ? 100 + (power * 800) : 400;
            const wdth = width ? 75 + (power * 50) : 100;
            const ital = italic ? power * 10 : 0;
            
            setSettings(`'wght' ${wght}, 'wdth' ${wdth}, 'slnt' ${-ital}`);
            if (alpha) setCharAlpha(0.3 + power * 0.7);
          };

          update();
        }, [mousePos, weight, width, italic, alpha]);

        return (
          <span
            key={i}
            ref={charRef}
            className="inline-block transition-transform duration-150 ease-out"
            style={{ 
              fontVariationSettings: settings,
              opacity: charAlpha,
              transform: scale ? `scaleY(${1 + charAlpha * 0.2})` : 'none',
              marginRight: char === ' ' ? '0.5em' : '0'
            }}
          >
            {char === ' ' ? '\u00A0' : char}
          </span>
        );
      })}
    </div>
  );
};

export default VariableFontText;
