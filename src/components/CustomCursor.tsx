import React, { useEffect, useRef } from 'react';

export const CustomCursor: React.FC = () => {
  const cursorRef = useRef<HTMLDivElement>(null);
  const cursorTrailRef = useRef<SVGSVGElement>(null);
  const mouseX = useRef(0);
  const mouseY = useRef(0);
  const trailParticles = useRef<Array<{ x: number; y: number; life: number }>>([]);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      mouseX.current = e.clientX;
      mouseY.current = e.clientY;

      // Update cursor position
      if (cursorRef.current) {
        cursorRef.current.style.left = `${e.clientX - 10}px`;
        cursorRef.current.style.top = `${e.clientY - 10}px`;
      }

      // Create trail particles
      if (Math.random() > 0.7) {
        trailParticles.current.push({
          x: e.clientX,
          y: e.clientY,
          life: 1
        });
      }
    };

    const handleMouseEnter = () => {
      if (cursorRef.current) {
        cursorRef.current.style.opacity = '1';
      }
    };

    const handleMouseLeave = () => {
      if (cursorRef.current) {
        cursorRef.current.style.opacity = '0';
      }
    };

    window.addEventListener('mousemove', handleMouseMove);
    document.addEventListener('mouseenter', handleMouseEnter);
    document.addEventListener('mouseleave', handleMouseLeave);

    // Animation loop for trail effect
    const animateTrail = () => {
      if (cursorTrailRef.current) {
        const svg = cursorTrailRef.current;
        svg.innerHTML = '';

        trailParticles.current = trailParticles.current
          .filter(p => p.life > 0)
          .map(p => ({ ...p, life: p.life - 0.05 }));

        trailParticles.current.forEach((particle) => {
          const circle = document.createElementNS('http://www.w3.org/2000/svg', 'circle');
          circle.setAttribute('cx', particle.x.toString());
          circle.setAttribute('cy', particle.y.toString());
          circle.setAttribute('r', (4 * particle.life).toString());
          circle.setAttribute('fill', `rgba(102, 126, 234, ${0.6 * particle.life})`);
          circle.setAttribute('filter', 'url(#blur)');
          svg.appendChild(circle);
        });
      }

      requestAnimationFrame(animateTrail);
    };

    animateTrail();

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      document.removeEventListener('mouseenter', handleMouseEnter);
      document.removeEventListener('mouseleave', handleMouseLeave);
    };
  }, []);

  return (
    <>
      {/* Hide default cursor */}
      <style>{`
        * {
          cursor: none !important;
        }
      `}</style>

      {/* Trail SVG */}
      <svg
        ref={cursorTrailRef}
        className="fixed top-0 left-0 w-full h-full pointer-events-none z-50"
        style={{ filter: 'blur(0.5px)' }}
      >
        <defs>
          <filter id="blur">
            <feGaussianBlur in="SourceGraphic" stdDeviation="2" />
          </filter>
        </defs>
      </svg>

      {/* Cursor dot */}
      <div
        ref={cursorRef}
        className="fixed w-5 h-5 pointer-events-none z-50 transition-opacity duration-200"
        style={{
          background: 'radial-gradient(circle, rgba(102, 126, 234, 0.8) 0%, rgba(118, 75, 162, 0.4) 100%)',
          borderRadius: '50%',
          boxShadow: '0 0 20px rgba(102, 126, 234, 0.6), 0 0 40px rgba(118, 75, 162, 0.3)',
          filter: 'drop-shadow(0 0 8px rgba(102, 126, 234, 0.5))',
        }}
      >
        {/* Inner glow */}
        <div
          className="absolute inset-1 rounded-full"
          style={{
            background: 'radial-gradient(circle, rgba(200, 200, 255, 0.6) 0%, transparent 100%)',
            animation: 'pulse 2s cubic-bezier(0.4, 0, 0.6, 1) infinite',
          }}
        />
      </div>
    </>
  );
};
