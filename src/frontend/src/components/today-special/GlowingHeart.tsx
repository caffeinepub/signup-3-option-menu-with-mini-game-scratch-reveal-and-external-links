import { useEffect, useState } from 'react';

export default function GlowingHeart() {
  const [currentMessage, setCurrentMessage] = useState<'love' | 'miss'>('love');
  const [isVisible, setIsVisible] = useState(true);

  useEffect(() => {
    const interval = setInterval(() => {
      // Fade out
      setIsVisible(false);
      
      // Wait for fade out, then switch message and fade in
      setTimeout(() => {
        setCurrentMessage(prev => prev === 'love' ? 'miss' : 'love');
        setIsVisible(true);
      }, 500);
    }, 3000);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="relative flex items-center justify-center w-full h-full min-h-[400px]">
      {/* Glowing heart */}
      <div className="relative">
        <svg
          width="200"
          height="200"
          viewBox="0 0 100 100"
          className="animate-heart-pulse"
        >
          <defs>
            <filter id="glow">
              <feGaussianBlur stdDeviation="3" result="coloredBlur"/>
              <feMerge>
                <feMergeNode in="coloredBlur"/>
                <feMergeNode in="SourceGraphic"/>
              </feMerge>
            </filter>
          </defs>
          <path
            d="M50,85 C50,85 15,60 15,40 C15,25 25,20 32,20 C40,20 45,25 50,35 C55,25 60,20 68,20 C75,20 85,25 85,40 C85,60 50,85 50,85 Z"
            fill="oklch(0.65 0.25 15)"
            filter="url(#glow)"
            className="heart-shape"
          />
        </svg>
        
        {/* Alternating text */}
        <div className="absolute inset-0 flex items-center justify-center">
          <p
            className={`text-2xl md:text-3xl font-bold text-white transition-opacity duration-500 ${
              isVisible ? 'opacity-100' : 'opacity-0'
            }`}
          >
            {currentMessage === 'love' ? 'Love you' : 'Miss you'}
          </p>
        </div>
      </div>
    </div>
  );
}
