import React, { useEffect, useRef } from 'react';

const EnhancedWaveBackground: React.FC = () => {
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

    const drawEnhancedWaveform = () => {
      // Clear with dark fade
      ctx.fillStyle = 'rgba(255, 255, 255, 0.01)';
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      const centerY = canvas.height / 2;
      const waveLength = 100;
      const amplitude = 50;

      // Draw glowing wave effect
      const waveConfigs = [
        { speed: 0.4, opacity: 0.3, offset: 0, thickness: 3, color: '#2254FF' },
        { speed: 0.2, opacity: 0.2, offset: 80, thickness: 2, color: '#7B61FF' },
        { speed: 0.6, opacity: 0.15, offset: 150, thickness: 2.5, color: '#00D4FF' },
      ];

      waveConfigs.forEach((config) => {
        // Draw shadow/glow
        ctx.shadowColor = config.color;
        ctx.shadowBlur = 15;
        ctx.shadowOffsetX = 0;
        ctx.shadowOffsetY = 0;

        ctx.strokeStyle = `rgba(${hexToRgb(config.color)}, ${config.opacity})`;
        ctx.lineWidth = config.thickness;
        ctx.lineCap = 'round';
        ctx.lineJoin = 'round';
        ctx.beginPath();

        let isFirstPoint = true;

        for (let x = 0; x < canvas.width + waveLength; x += 4) {
          const y =
            centerY +
            Math.sin((x - time * config.speed + config.offset) / waveLength) *
              amplitude;

          if (isFirstPoint) {
            ctx.moveTo(x, y);
            isFirstPoint = false;
          } else {
            ctx.lineTo(x, y);
          }
        }

        ctx.stroke();
        ctx.shadowBlur = 0;
      });

      time += 0.8;
      animationId = requestAnimationFrame(drawEnhancedWaveform);
    };

    const hexToRgb = (hex: string) => {
      const result = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(hex);
      return result ? `${parseInt(result[1], 16)}, ${parseInt(result[2], 16)}, ${parseInt(result[3], 16)}` : '34, 84, 255';
    };

    drawEnhancedWaveform();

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

export default EnhancedWaveBackground;
