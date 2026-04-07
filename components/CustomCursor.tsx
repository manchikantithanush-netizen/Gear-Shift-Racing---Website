import React, { useEffect, useRef, useState } from 'react';

const CustomCursor: React.FC = () => {
  const cursorRef = useRef<HTMLDivElement>(null);
  const positionRef = useRef({ x: 0, y: 0 });
  const targetRef = useRef({ x: 0, y: 0 });
  const [isHovering, setIsHovering] = useState(false);
  
  useEffect(() => {
    // Only run cursor logic on desktop
    if (window.matchMedia("(pointer: coarse)").matches) return;

    const handleMouseMove = (e: MouseEvent) => {
      targetRef.current = { x: e.clientX, y: e.clientY };
      
      // Check if hovering over clickable elements
      const target = e.target as HTMLElement;
      const clickable = target.closest('a, button, input, textarea, [role="button"]');
      setIsHovering(!!clickable);
    };

    const handleMouseDown = () => {
      if (cursorRef.current) {
        cursorRef.current.classList.add('scale-75');
      }
    };

    const handleMouseUp = () => {
      if (cursorRef.current) {
        cursorRef.current.classList.remove('scale-75');
      }
    };

    window.addEventListener('mousemove', handleMouseMove);
    window.addEventListener('mousedown', handleMouseDown);
    window.addEventListener('mouseup', handleMouseUp);

    const animate = () => {
      // Linear interpolation (Lerp)
      const speed = 0.15;
      
      positionRef.current.x += (targetRef.current.x - positionRef.current.x) * speed;
      positionRef.current.y += (targetRef.current.y - positionRef.current.y) * speed;

      if (cursorRef.current) {
        const offset = isHovering ? 32 : 12;
        const x = positionRef.current.x - offset; 
        const y = positionRef.current.y - offset;
        cursorRef.current.style.transform = `translate3d(${x}px, ${y}px, 0)`;
      }

      requestAnimationFrame(animate);
    };

    const animationId = requestAnimationFrame(animate);

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mousedown', handleMouseDown);
      window.removeEventListener('mouseup', handleMouseUp);
      cancelAnimationFrame(animationId);
    };
  }, [isHovering]);

  return (
    <div 
      ref={cursorRef}
      className={`
        hidden md:block 
        fixed top-0 left-0 rounded-full pointer-events-none z-[9999] 
        transition-all duration-300 ease-out
        ${isHovering 
          ? 'w-16 h-16 bg-white/10 backdrop-blur-md border border-white/20' 
          : 'w-6 h-6 border-2 border-gsr-red mix-blend-difference'
        }
      `}
      style={{ willChange: 'transform, width, height' }}
    />
  );
};

export default CustomCursor;