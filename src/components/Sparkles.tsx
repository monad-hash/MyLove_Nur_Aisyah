import React from 'react';

const Sparkles: React.FC = () => {
  return (
    <div className="fixed inset-0 pointer-events-none overflow-hidden">
      {/* Large sparkles */}
      {[...Array(12)].map((_, i) => (
        <div
          key={`large-${i}`}
          className="absolute w-2 h-2 bg-pink-200 rounded-full opacity-30"
          style={{
            left: `${Math.random() * 100}%`,
            top: `${Math.random() * 100}%`,
            animationDelay: `${Math.random() * 4}s`,
            animation: `twinkle ${3 + Math.random() * 2}s infinite`
          }}
        />
      ))}
      
      {/* Medium sparkles */}
      {[...Array(20)].map((_, i) => (
        <div
          key={`medium-${i}`}
          className="absolute w-1 h-1 bg-pink-300 rounded-full opacity-40"
          style={{
            left: `${Math.random() * 100}%`,
            top: `${Math.random() * 100}%`,
            animationDelay: `${Math.random() * 4}s`,
            animation: `twinkle ${2 + Math.random() * 3}s infinite`
          }}
        />
      ))}
      
      {/* Small sparkles */}
      {[...Array(30)].map((_, i) => (
        <div
          key={`small-${i}`}
          className="absolute w-0.5 h-0.5 bg-pink-400 rounded-full opacity-20"
          style={{
            left: `${Math.random() * 100}%`,
            top: `${Math.random() * 100}%`,
            animationDelay: `${Math.random() * 4}s`,
            animation: `twinkle ${1.5 + Math.random() * 2}s infinite`
          }}
        />
      ))}
    </div>
  );
};

export default Sparkles;