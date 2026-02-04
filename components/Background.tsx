import React, { useEffect, useState } from 'react';

const Background: React.FC = () => {
  const [hearts, setHearts] = useState<number[]>([]);

  useEffect(() => {
    // Initialize heart elements
    const initialHearts = Array.from({ length: 20 }, (_, i) => i);
    setHearts(initialHearts);
  }, []);

  return (
    <div className="fixed inset-0 z-0 overflow-hidden pointer-events-none">
      {/* Soft Gradient Overlay */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-rose-900/40 via-rose-950/80 to-rose-950 mix-blend-multiply"></div>
      
      {/* Blurred Orbs */}
      <div className="absolute top-[-10%] left-[-10%] w-96 h-96 bg-rose-600 rounded-full mix-blend-screen filter blur-[100px] opacity-20 animate-pulse-slow"></div>
      <div className="absolute bottom-[-10%] right-[-10%] w-96 h-96 bg-rose-400 rounded-full mix-blend-screen filter blur-[100px] opacity-20 animate-pulse-slow delay-1000"></div>

      {/* Falling Hearts */}
      {hearts.map((i) => (
        <div
          key={i}
          className="absolute text-rose-300/30 animate-fall"
          style={{
            left: `${Math.random() * 100}%`,
            top: `-${Math.random() * 20}%`,
            fontSize: `${Math.random() * 20 + 10}px`,
            animationDuration: `${Math.random() * 10 + 10}s`,
            animationDelay: `${Math.random() * 5}s`,
          }}
        >
          ♥
        </div>
      ))}
    </div>
  );
};

export default Background;
