
import React, { useEffect, useState, useCallback, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';

interface Particle {
  id: number;
  x: number;
  y: number;
  size: number;
  color: string;
  angle: number;
  velocity: number;
  life: number;
  type: 'star' | 'data';
}

const CosmicFollow: React.FC = () => {
  const [particles, setParticles] = useState<Particle[]>([]);
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  const lastPos = useRef({ x: 0, y: 0 });

  const addParticle = useCallback((x: number, y: number) => {
    const id = Math.random();
    const size = Math.random() * 3 + 1;
    
    // Cosmic digital palette
    const colors = [
      '#22c55e', // Green
      '#10b981', // Emerald
      '#06b6d4', // Cyan
      '#14b8a6', // Teal
      '#ffffff', // White (for stars)
    ];
    const color = colors[Math.floor(Math.random() * colors.length)];
    
    const angle = Math.random() * Math.PI * 2;
    const velocity = Math.random() * 1.5 + 0.5;
    const type = Math.random() > 0.7 ? 'data' : 'star';

    const newParticle: Particle = { id, x, y, size, color, angle, velocity, life: 1, type };
    
    setParticles((prev) => [...prev.slice(-40), newParticle]);
  }, []);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      const dx = e.clientX - lastPos.current.x;
      const dy = e.clientY - lastPos.current.y;
      const dist = Math.sqrt(dx * dx + dy * dy);

      setMousePos({ x: e.clientX, y: e.clientY });

      // Only add particles if moving or randomly
      if (dist > 5 || Math.random() > 0.95) {
        addParticle(e.clientX, e.clientY);
        lastPos.current = { x: e.clientX, y: e.clientY };
      }
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, [addParticle]);

  return (
    <div className="fixed inset-0 pointer-events-none z-[40] overflow-hidden">
      {/* Nebula Glow */}
      <motion.div
        animate={{ 
          x: mousePos.x, 
          y: mousePos.y,
          scale: [1, 1.1, 1],
          opacity: [0.15, 0.25, 0.15]
        }}
        transition={{ 
          x: { type: 'spring', damping: 25, stiffness: 150, mass: 0.5 },
          y: { type: 'spring', damping: 25, stiffness: 150, mass: 0.5 },
          scale: { duration: 4, repeat: Infinity },
          opacity: { duration: 3, repeat: Infinity }
        }}
        className="absolute w-[400px] h-[400px] -translate-x-1/2 -translate-y-1/2 rounded-full"
        style={{
          background: 'radial-gradient(circle, rgba(34, 197, 94, 0.3) 0%, rgba(6, 182, 212, 0.1) 40%, transparent 70%)',
          filter: 'blur(60px)',
        }}
      />

      {/* Particles Trail */}
      <AnimatePresence mode="popLayout">
        {particles.map((p) => (
          <motion.div
            key={p.id}
            initial={{ 
              x: p.x, 
              y: p.y, 
              opacity: 0.8, 
              scale: 0,
              rotate: 0
            }}
            animate={{ 
              x: p.x + Math.cos(p.angle) * 80 * p.velocity,
              y: p.y + Math.sin(p.angle) * 80 * p.velocity,
              opacity: 0,
              scale: p.type === 'data' ? [1, 1.5, 0] : 1,
              rotate: p.type === 'data' ? 180 : 0,
            }}
            exit={{ opacity: 0 }}
            transition={{ duration: 2, ease: "easeOut" }}
            onAnimationComplete={() => {
              setParticles((prev) => prev.filter((item) => item.id !== p.id));
            }}
            className={`absolute ${p.type === 'data' ? 'rounded-sm' : 'rounded-full'}`}
            style={{ 
              width: p.size, 
              height: p.size, 
              backgroundColor: p.color,
              boxShadow: `0 0 8px ${p.color}, 0 0 16px ${p.color}${p.type === 'data' ? '' : '44'}`
            }}
          />
        ))}
      </AnimatePresence>

      {/* Subtle Background Stars (Static but twinkling) */}
      <div className="absolute inset-0 opacity-20">
        {[...Array(20)].map((_, i) => (
          <motion.div
            key={`bg-star-${i}`}
            initial={{ opacity: Math.random() }}
            animate={{ opacity: [0.2, 0.8, 0.2] }}
            transition={{ 
              duration: 2 + Math.random() * 3, 
              repeat: Infinity, 
              delay: Math.random() * 5 
            }}
            className="absolute w-0.5 h-0.5 bg-white rounded-full"
            style={{
              top: `${Math.random() * 100}%`,
              left: `${Math.random() * 100}%`,
              boxShadow: '0 0 4px #fff'
            }}
          />
        ))}
      </div>
    </div>
  );
};

export default CosmicFollow;
