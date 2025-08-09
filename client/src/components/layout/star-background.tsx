import { useEffect, useRef } from "react";

export default function StarBackground() {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const createStars = () => {
      const numStars = 150;
      
      for (let i = 0; i < numStars; i++) {
        const star = document.createElement('div');
        star.className = 'star absolute bg-white rounded-full';
        
        // Random size and position
        const size = Math.random() * 3 + 1;
        star.style.width = `${size}px`;
        star.style.height = `${size}px`;
        star.style.left = `${Math.random() * 100}%`;
        star.style.top = `${Math.random() * 100}%`;
        
        // Random animation delay and duration
        star.style.animationDelay = `${Math.random() * 20}s`;
        star.style.animationDuration = `${Math.random() * 10 + 15}s`;
        
        // Random opacity for twinkling effect
        star.style.opacity = `${Math.random() * 0.5 + 0.5}`;
        
        container.appendChild(star);
      }
    };

    createStars();

    return () => {
      if (container) {
        container.innerHTML = '';
      }
    };
  }, []);

  return (
    <div 
      ref={containerRef}
      className="stars fixed inset-0 pointer-events-none z-0"
      data-testid="star-background"
    />
  );
}
