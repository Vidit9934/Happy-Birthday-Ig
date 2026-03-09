import { useEffect, useState } from 'react';

export default function Sparkles() {
  const [sparkles, setSparkles] = useState([]);

  useEffect(() => {
    const interval = setInterval(() => {
      const id = Date.now() + Math.random();
      setSparkles(prev => [
        ...prev.slice(-20),
        {
          id,
          left: Math.random() * 100,
          top: Math.random() * 100,
          size: 8 + Math.random() * 16,
          delay: Math.random() * 3,
        },
      ]);
    }, 500);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="fixed inset-0 pointer-events-none z-40 overflow-hidden">
      {sparkles.map(s => (
        <span
          key={s.id}
          className="absolute animate-twinkle"
          style={{
            left: `${s.left}%`,
            top: `${s.top}%`,
            fontSize: `${s.size}px`,
            animationDelay: `${s.delay}s`,
          }}
        >
          ✨
        </span>
      ))}
    </div>
  );
}
