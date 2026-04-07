import React, { useEffect, useRef } from 'react';

const Particles: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let particles: { x: number; y: number; speed: number; length: number; opacity: number }[] = [];
    let animationFrameId: number;

    const resizeCanvas = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };

    const createParticles = () => {
      const particleCount = Math.floor(window.innerWidth / 15); // Density based on width
      particles = [];
      for (let i = 0; i < particleCount; i++) {
        particles.push({
          x: Math.random() * canvas.width,
          y: Math.random() * canvas.height,
          speed: Math.random() * 2 + 0.5,
          length: Math.random() * 50 + 10,
          opacity: Math.random() * 0.3 + 0.05,
        });
      }
    };

    const draw = () => {
      // Clear with trail effect for speed sensation
      ctx.fillStyle = 'rgba(0, 0, 0, 0.1)'; // Hardcoded black trail for now, relying on blend mode for light theme
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      // Check for light mode via body class to change particle color
      const isLightMode = document.body.classList.contains('light-mode');
      const particleColor = isLightMode ? '0, 0, 0' : '255, 255, 255';

      particles.forEach((p) => {
        ctx.beginPath();
        ctx.strokeStyle = `rgba(${particleColor}, ${p.opacity})`;
        ctx.lineWidth = 1;
        ctx.moveTo(p.x, p.y);
        ctx.lineTo(p.x - p.length, p.y);
        ctx.stroke();

        // Update position
        p.x += p.speed;

        // Reset if off screen
        if (p.x > canvas.width + p.length) {
          p.x = -p.length;
          p.y = Math.random() * canvas.height;
        }
      });

      animationFrameId = requestAnimationFrame(draw);
    };

    window.addEventListener('resize', resizeCanvas);
    resizeCanvas();
    createParticles();
    draw();

    return () => {
      window.removeEventListener('resize', resizeCanvas);
      cancelAnimationFrame(animationFrameId);
    };
  }, []);

  return (
    <canvas 
      ref={canvasRef} 
      className="fixed top-0 left-0 w-full h-full pointer-events-none z-0 opacity-40 mix-blend-screen light:mix-blend-multiply"
    />
  );
};

export default Particles;