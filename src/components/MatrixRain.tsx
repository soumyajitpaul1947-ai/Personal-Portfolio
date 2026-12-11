import { useEffect, useRef } from 'react';

const MATRIX_CHARS =
  'アァカサタナハマヤャラワガザダバパイィキシチニヒミリヰギジヂビピウゥクスツヌフムユュルグズブヅプエェケセテネヘメレヱゲゼデベペオォコソトノホモヨョロヲゴゾドボポヴッンABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789';

export default function MatrixRain() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const fontSize = 16;
    let drops: number[] = [];
    let animationFrameId = 0;
    let lastTime = 0;
    const frameInterval = 1000 / 30; // ~30 FPS for classic terminal cadence

    const initDimensions = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
      const columns = Math.ceil(canvas.width / fontSize);

      if (drops.length === 0) {
        drops = Array.from({ length: columns }, () => Math.floor(Math.random() * -30));
      } else if (columns > drops.length) {
        const extra = Array.from(
          { length: columns - drops.length },
          () => Math.floor(Math.random() * -20)
        );
        drops = drops.concat(extra);
      } else if (columns < drops.length) {
        drops = drops.slice(0, columns);
      }
    };

    initDimensions();
    window.addEventListener('resize', initDimensions);

    const draw = (timestamp: number) => {
      animationFrameId = window.requestAnimationFrame(draw);

      if (timestamp - lastTime < frameInterval) return;
      lastTime = timestamp;

      ctx.fillStyle = 'rgba(5, 5, 5, 0.05)';
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      ctx.fillStyle = '#00ff41';
      ctx.font = `${fontSize}px monospace`;

      for (let i = 0; i < drops.length; i++) {
        const char = MATRIX_CHARS.charAt(Math.floor(Math.random() * MATRIX_CHARS.length));
        const x = i * fontSize;
        const y = drops[i] * fontSize;

        if (y >= 0) {
          ctx.fillText(char, x, y);
        }

        if (y > canvas.height && Math.random() > 0.975) {
          drops[i] = 0;
        } else {
          drops[i] += 1;
        }
      }
    };

    animationFrameId = window.requestAnimationFrame(draw);

    return () => {
      window.removeEventListener('resize', initDimensions);
      window.cancelAnimationFrame(animationFrameId);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="fixed top-0 left-0 w-full h-full z-0 opacity-80 pointer-events-none matrix-rain-mask"
    />
  );
}
