
import React from 'react';
import { Gamepad2 } from 'lucide-react';

const SplashScreen: React.FC = () => {
  return (
    <div className="fixed inset-0 flex flex-col items-center justify-center z-50 bg-black">
      <div className="relative flex flex-col items-center">
        {/* Refined Minimalist Logo */}
        <div className="mb-12 relative">
           <div className="absolute inset-0 bg-green-500 rounded-full blur-[80px] opacity-10 animate-pulse"></div>
           <div className="relative z-10 p-6 bg-zinc-950 border border-white/10 rounded-3xl shadow-2xl">
              <Gamepad2 size={64} className="text-green-500" />
              <div className="absolute -top-1 -right-1 flex">
                 <span className="relative flex h-3 w-3">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-3 w-3 bg-green-500"></span>
                </span>
              </div>
           </div>
        </div>
        
        <div className="text-center">
          <h1 className="text-4xl md:text-5xl font-black font-mono tracking-[0.2em] text-white">
            BORN SOFTWARE
          </h1>
          <div className="mt-4 flex items-center justify-center space-x-3 text-[10px] font-mono text-white/30 uppercase tracking-[0.4em]">
            <span>Initializing</span>
            <div className="flex space-x-1">
                <span className="w-1 h-1 bg-green-500 rounded-full animate-bounce [animation-delay:-0.3s]"></span>
                <span className="w-1 h-1 bg-green-500 rounded-full animate-bounce [animation-delay:-0.15s]"></span>
                <span className="w-1 h-1 bg-green-500 rounded-full animate-bounce"></span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SplashScreen;
