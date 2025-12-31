
import React, { useRef, useEffect } from 'react';

interface LetterGlitchProps {
  glitchColors?: string[];
  glitchSpeed?: number;
  centerVignette?: boolean;
  outerVignette?: boolean;
  smooth?: boolean;
  characters?: string;
}

const LetterGlitch: React.FC<LetterGlitchProps> = ({
  glitchColors = ['#00f2ff', '#6366f1', '#ff00ff'],
  glitchSpeed = 50,
  centerVignette = false,
  outerVignette = true,
  smooth = true,
  characters = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ!@#$&*()-_+=/[]{};:<>.,0123456789'
}) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationFrameId: number;
    let width = 0;
    let height = 0;
    
    const fontSize = 14;
    const columns = Math.ceil(window.innerWidth / fontSize);
    const rows = Math.ceil(window.innerHeight / fontSize);
    
    // Harf matrisi durumu
    const grid: { char: string; color: string; opacity: number; targetOpacity: number }[] = [];
    for (let i = 0; i < columns * rows; i++) {
      grid.push({
        char: characters[Math.floor(Math.random() * characters.length)],
        color: glitchColors[Math.floor(Math.random() * glitchColors.length)],
        opacity: 0,
        targetOpacity: Math.random() > 0.9 ? Math.random() * 0.5 : 0
      });
    }

    const resize = () => {
      width = canvas.width = canvas.parentElement?.offsetWidth || window.innerWidth;
      height = canvas.height = canvas.parentElement?.offsetHeight || window.innerHeight;
    };

    window.addEventListener('resize', resize);
    resize();

    let lastGlitchTime = 0;

    const render = (time: number) => {
      ctx.clearRect(0, 0, width, height);

      // Glitch güncelleme
      if (time - lastGlitchTime > glitchSpeed) {
        for (let i = 0; i < 20; i++) {
          const idx = Math.floor(Math.random() * grid.length);
          grid[idx].char = characters[Math.floor(Math.random() * characters.length)];
          grid[idx].targetOpacity = Math.random() > 0.8 ? Math.random() * 0.4 : 0;
          if (Math.random() > 0.95) {
            grid[idx].color = glitchColors[Math.floor(Math.random() * glitchColors.length)];
          }
        }
        lastGlitchTime = time;
      }

      ctx.font = `bold ${fontSize}px JetBrains Mono, monospace`;
      
      for (let r = 0; r < rows; r++) {
        for (let c = 0; c < columns; c++) {
          const idx = r * columns + c;
          const cell = grid[idx];

          if (smooth) {
            cell.opacity += (cell.targetOpacity - cell.opacity) * 0.1;
          } else {
            cell.opacity = cell.targetOpacity;
          }

          if (cell.opacity > 0.01) {
            ctx.fillStyle = cell.color;
            ctx.globalAlpha = cell.opacity;
            ctx.fillText(cell.char, c * fontSize, r * fontSize + fontSize);
          }
        }
      }

      ctx.globalAlpha = 1.0;

      // Vignette Efektleri
      if (outerVignette) {
        const grd = ctx.createRadialGradient(width / 2, height / 2, 0, width / 2, height / 2, Math.max(width, height) / 1.5);
        grd.addColorStop(0, 'rgba(2, 6, 23, 0)');
        grd.addColorStop(1, 'rgba(2, 6, 23, 0.8)');
        ctx.fillStyle = grd;
        ctx.fillRect(0, 0, width, height);
      }

      if (centerVignette) {
        const grd = ctx.createRadialGradient(width / 2, height / 2, 0, width / 2, height / 2, 200);
        grd.addColorStop(0, 'rgba(0, 242, 255, 0.05)');
        grd.addColorStop(1, 'rgba(2, 6, 23, 0)');
        ctx.fillStyle = grd;
        ctx.fillRect(0, 0, width, height);
      }

      animationFrameId = requestAnimationFrame(render);
    };

    animationFrameId = requestAnimationFrame(render);

    return () => {
      window.removeEventListener('resize', resize);
      cancelAnimationFrame(animationFrameId);
    };
  }, [glitchColors, glitchSpeed, centerVignette, outerVignette, smooth, characters]);

  return (
    <canvas 
      ref={canvasRef} 
      className="absolute inset-0 pointer-events-none z-0"
      style={{ mixBlendMode: 'screen' }}
    />
  );
};

export default LetterGlitch;
