
import React, { useState, useEffect, useRef } from 'react';

interface TrueFocusProps {
  sentence?: string;
  separator?: string;
  manualMode?: boolean;
  blurAmount?: number;
  borderColor?: string;
  glowColor?: string;
  animationDuration?: number;
  pauseBetweenAnimations?: number;
}

const TrueFocus: React.FC<TrueFocusProps> = ({
  sentence = 'True Focus',
  separator = ' ',
  manualMode = false,
  blurAmount = 5,
  borderColor = '#00f2ff',
  glowColor = 'rgba(0, 242, 255, 0.6)',
  animationDuration = 0.5,
  pauseBetweenAnimations = 1,
}) => {
  const words = sentence.split(separator);
  const [activeIndex, setActiveIndex] = useState(0);
  const [focusRect, setFocusRect] = useState({ left: 0, top: 0, width: 0, height: 0 });
  const wordRefs = useRef<(HTMLSpanElement | null)[]>([]);

  useEffect(() => {
    if (manualMode) return;

    const interval = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % words.length);
    }, (animationDuration + pauseBetweenAnimations) * 1000);

    return () => clearInterval(interval);
  }, [manualMode, words.length, animationDuration, pauseBetweenAnimations]);

  useEffect(() => {
    const activeWord = wordRefs.current[activeIndex];
    if (activeWord) {
      setFocusRect({
        left: activeWord.offsetLeft,
        top: activeWord.offsetTop,
        width: activeWord.offsetWidth,
        height: activeWord.offsetHeight,
      });
    }
  }, [activeIndex]);

  return (
    <div className="relative inline-flex flex-wrap items-center justify-center gap-x-[0.3em] gap-y-[0.1em]">
      {/* Focus Border */}
      <div
        className="absolute pointer-events-none transition-all ease-in-out z-10"
        style={{
          left: focusRect.left,
          top: focusRect.top,
          width: focusRect.width,
          height: focusRect.height,
          borderLeft: `2px solid ${borderColor}`,
          borderRight: `2px solid ${borderColor}`,
          boxShadow: `0 0 15px ${glowColor}`,
          transitionDuration: `${animationDuration}s`,
        }}
      >
        <div className="absolute top-0 left-[-2px] w-[6px] h-[2px]" style={{ backgroundColor: borderColor }} />
        <div className="absolute bottom-0 left-[-2px] w-[6px] h-[2px]" style={{ backgroundColor: borderColor }} />
        <div className="absolute top-0 right-[-2px] w-[6px] h-[2px]" style={{ backgroundColor: borderColor }} />
        <div className="absolute bottom-0 right-[-2px] w-[6px] h-[2px]" style={{ backgroundColor: borderColor }} />
      </div>

      {words.map((word, index) => (
        <span
          key={index}
          // Fix: Ensure the ref callback returns void to avoid TypeScript assignment error
          ref={(el) => { wordRefs.current[index] = el; }}
          className="relative transition-all duration-300 ease-in-out cursor-pointer"
          style={{
            filter: index === activeIndex ? 'blur(0px)' : `blur(${blurAmount}px)`,
            opacity: index === activeIndex ? 1 : 0.4,
          }}
          onMouseEnter={() => manualMode && setActiveIndex(index)}
        >
          {word}
        </span>
      ))}
    </div>
  );
};

export default TrueFocus;
