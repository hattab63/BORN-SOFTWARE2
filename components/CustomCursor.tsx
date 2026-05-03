
import React, { useEffect, useRef, useState } from 'react';
import { Gamepad2 } from 'lucide-react';

const CustomCursor: React.FC = () => {
  const cursorRef = useRef<HTMLDivElement>(null);
  const [isPointer, setIsPointer] = useState(false);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      if (cursorRef.current) {
        cursorRef.current.style.transform = `translate3d(${e.clientX}px, ${e.clientY}px, 0)`;
      }
      
      const target = e.target as HTMLElement;
      setIsPointer(
        window.getComputedStyle(target).cursor === 'pointer' || 
        target.tagName === 'BUTTON' || 
        target.tagName === 'A'
      );
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  return (
    <div 
      ref={cursorRef} 
      className="fixed top-0 left-0 pointer-events-none z-[9999] -translate-x-1/2 -translate-y-1/2 transition-transform duration-75 ease-out"
    >
      <div className={`relative flex items-center justify-center transition-all duration-300 ${isPointer ? 'scale-125' : 'scale-100'}`}>
        <div className="absolute inset-0 bg-green-500/20 blur-md rounded-full"></div>
        <div className={`p-1.5 border ${isPointer ? 'border-green-400 bg-green-500/10' : 'border-white/20 bg-black/40'} rounded-lg backdrop-blur-sm transition-colors`}>
           <Gamepad2 size={18} className={`${isPointer ? 'text-green-400' : 'text-white/60'}`} />
        </div>
        {/* Subtle dot */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-0.5 h-0.5 bg-green-500 rounded-full"></div>
      </div>
    </div>
  );
};

export default CustomCursor;
