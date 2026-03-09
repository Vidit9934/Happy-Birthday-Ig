import { useState, useEffect, useRef, useCallback } from 'react';
import { motion } from 'framer-motion';

const GOAL = 10;

export default function CatchHeartsGame({ onComplete }) {
  const [score, setScore] = useState(0);
  const [hearts, setHearts] = useState([]);
  const [basketX, setBasketX] = useState(50);
  const gameRef = useRef(null);
  const animFrameRef = useRef(null);
  const completed = useRef(false);

  // Spawn hearts
  useEffect(() => {
    const interval = setInterval(() => {
      setHearts(prev => [
        ...prev,
        {
          id: Date.now() + Math.random(),
          x: 5 + Math.random() * 90,
          y: -5,
          speed: 0.4 + Math.random() * 0.4,
          emoji: ['💖', '💕', '❤️', '💗', '🩷'][Math.floor(Math.random() * 5)],
        },
      ]);
    }, 600);
    return () => clearInterval(interval);
  }, []);

  // Game loop
  useEffect(() => {
    let lastTime = performance.now();

    const tick = (now) => {
      const dt = now - lastTime;
      lastTime = now;

      setHearts(prev => {
        const alive = [];
        let newScore = 0;
        for (const h of prev) {
          const newY = h.y + h.speed * (dt / 16);
          if (newY > 100) continue; // fell off
          // Check catch
          if (newY > 82 && newY < 95 && Math.abs(h.x - basketX) < 12) {
            newScore++;
            continue;
          }
          alive.push({ ...h, y: newY });
        }
        if (newScore > 0) {
          setScore(s => {
            const next = s + newScore;
            if (next >= GOAL && !completed.current) {
              completed.current = true;
              setTimeout(() => onComplete(), 500);
            }
            return next;
          });
        }
        return alive;
      });

      animFrameRef.current = requestAnimationFrame(tick);
    };

    animFrameRef.current = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(animFrameRef.current);
  }, [basketX, onComplete]);

  // Handle mouse/touch movement
  const handleMove = useCallback((clientX) => {
    if (!gameRef.current) return;
    const rect = gameRef.current.getBoundingClientRect();
    const x = ((clientX - rect.left) / rect.width) * 100;
    setBasketX(Math.max(5, Math.min(95, x)));
  }, []);

  return (
    <div
      ref={gameRef}
      className="relative w-full max-w-md h-[400px] bg-gradient-to-b from-green-100 via-green-50 to-green-200 rounded-2xl overflow-hidden border-2 border-green-300 shadow-lg cursor-none touch-none"
      onMouseMove={e => handleMove(e.clientX)}
      onTouchMove={e => handleMove(e.touches[0].clientX)}
    >
      {/* Bamboo decorations */}
      <div className="absolute top-0 left-2 text-4xl opacity-30">🎋</div>
      <div className="absolute top-0 right-2 text-4xl opacity-30">🎋</div>

      {/* Score */}
      <div className="absolute top-3 left-1/2 -translate-x-1/2 bg-white/80 backdrop-blur-sm rounded-full px-4 py-1 z-10">
        <span className="dancing-text text-lg text-purple-700 font-bold">
          {score} / {GOAL} 💖
        </span>
      </div>

      {/* Falling hearts */}
      {hearts.map(h => (
        <div
          key={h.id}
          className="absolute text-2xl transition-none"
          style={{ left: `${h.x}%`, top: `${h.y}%`, transform: 'translate(-50%, -50%)' }}
        >
          {h.emoji}
        </div>
      ))}

      {/* Basket */}
      <div
        className="absolute bottom-4 text-4xl transition-none"
        style={{ left: `${basketX}%`, transform: 'translateX(-50%)' }}
      >
        🧺
      </div>

      {/* Instructions */}
      <div className="absolute bottom-0 left-0 right-0 text-center pb-1">
        <p className="dancing-text text-xs text-green-700 opacity-70">Move to catch hearts!</p>
      </div>
    </div>
  );
}
