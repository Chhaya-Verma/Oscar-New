import React, { useEffect, useRef } from 'react';

const AnimatedWaveBackground: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    // Set canvas size
    const resizeCanvas = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    resizeCanvas();
    window.addEventListener('resize', resizeCanvas);

    let animationId: number;
    let time = 0;

    const drawWaveform = () => {
      // Clear canvas with semi-transparent background for trail effect
      ctx.fillStyle = 'rgba(255, 255, 255, 0.02)';
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      const waveHeight = canvas.height / 4;
      const centerY = canvas.height / 2;
      const waveLength = 120;
      const amplitude = 40;

      // Draw multiple waves with different speeds and opacities
      const waves = [
        { speed: 0.5, opacity: 0.15, offset: 0, thickness: 2 },
        { speed: 0.3, opacity: 0.1, offset: 100, thickness: 1.5 },
        { speed: 0.7, opacity: 0.12, offset: 50, thickness: 2.5 },
      ];

      waves.forEach((wave) => {
        ctx.strokeStyle = `rgba(34, 84, 255, ${wave.opacity})`;
        ctx.lineWidth = wave.thickness;
        ctx.lineCap = 'round';
        ctx.lineJoin = 'round';
        ctx.beginPath();

        let isFirstPoint = true;

        for (let x = 0; x < canvas.width + waveLength; x += 5) {
          const y =
            centerY +
            Math.sin((x - time * wave.speed + wave.offset) / waveLength) *
              amplitude;

          if (isFirstPoint) {
            ctx.moveTo(x, y);
            isFirstPoint = false;
          } else {
            ctx.lineTo(x, y);
          }
        }

        ctx.stroke();
      });

      // Add gradient overlay for top wave effect
      const gradient = ctx.createLinearGradient(0, 0, 0, canvas.height);
      gradient.addColorStop(0, 'rgba(255, 255, 255, 0)');
      gradient.addColorStop(0.4, 'rgba(34, 84, 255, 0.02)');
      gradient.addColorStop(1, 'rgba(255, 255, 255, 0)');

      ctx.fillStyle = gradient;
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      time += 1;
      animationId = requestAnimationFrame(drawWaveform);
    };

    drawWaveform();

    return () => {
      window.removeEventListener('resize', resizeCanvas);
      cancelAnimationFrame(animationId);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="fixed top-0 left-0 w-full h-full pointer-events-none"
      style={{ zIndex: 0 }}
    />
  );
};

export default AnimatedWaveBackground;
