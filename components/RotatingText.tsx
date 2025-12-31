
import React, { useState, useEffect, useCallback } from 'react';
import { motion, AnimatePresence, Transition } from 'framer-motion';

interface RotatingTextProps {
  texts: string[];
  rotationInterval?: number;
  initial?: any;
  animate?: any;
  exit?: any;
  animatePresenceMode?: "wait" | "popLayout" | "sync";
  animatePresenceInitial?: boolean;
  staggerDuration?: number;
  staggerFrom?: "first" | "last" | "center" | number;
  transition?: Transition;
  loop?: boolean;
  auto?: boolean;
  splitBy?: "characters" | "words" | "lines";
  onNext?: (index: number) => void;
  mainClassName?: string;
  splitLevelClassName?: string;
  elementLevelClassName?: string;
}

const RotatingText: React.FC<RotatingTextProps> = ({
  texts = [],
  rotationInterval = 3000,
  initial = { y: "100%", opacity: 0 },
  animate = { y: 0, opacity: 1 },
  exit = { y: "-120%", opacity: 0 },
  animatePresenceMode = "wait",
  animatePresenceInitial = false,
  staggerDuration = 0.05,
  transition = { type: "spring", damping: 25, stiffness: 200 },
  loop = true,
  auto = true,
  splitBy = "characters",
  onNext,
  mainClassName = '',
  splitLevelClassName = '',
  elementLevelClassName = '',
}) => {
  const [currentTextIndex, setCurrentTextIndex] = useState(0);

  const nextText = useCallback(() => {
    if (texts.length === 0) return;
    setCurrentTextIndex((prev) => {
      if (!loop && prev === texts.length - 1) return prev;
      const nextIdx = (prev + 1) % texts.length;
      if (onNext) onNext(nextIdx);
      return nextIdx;
    });
  }, [texts.length, loop, onNext]);

  useEffect(() => {
    if (!auto || texts.length === 0) return;
    const interval = setInterval(nextText, rotationInterval);
    return () => clearInterval(interval);
  }, [auto, rotationInterval, nextText, texts.length]);

  if (texts.length === 0) return null;

  const currentText = texts[currentTextIndex] || "";

  const renderElements = () => {
    if (splitBy === "characters") {
      return currentText.split('').map((char, i) => (
        <motion.span
          key={`${currentTextIndex}-${i}`}
          initial={initial}
          animate={animate}
          exit={exit}
          transition={{
            ...transition,
            delay: i * staggerDuration
          }}
          className={`inline-block whitespace-pre ${elementLevelClassName}`}
        >
          {char === ' ' ? '\u00A0' : char}
        </motion.span>
      ));
    }
    
    return (
      <motion.span
        key={currentTextIndex}
        initial={initial}
        animate={animate}
        exit={exit}
        transition={transition}
        className={elementLevelClassName}
      >
        {currentText}
      </motion.span>
    );
  };

  return (
    <div className={`relative flex items-center justify-center overflow-hidden ${mainClassName}`}>
      <AnimatePresence mode={animatePresenceMode} initial={animatePresenceInitial}>
        <motion.div
          key={currentTextIndex}
          className={`flex flex-wrap justify-center ${splitLevelClassName}`}
        >
          {renderElements()}
        </motion.div>
      </AnimatePresence>
    </div>
  );
};

export default RotatingText;
