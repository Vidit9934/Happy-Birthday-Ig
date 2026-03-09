import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const ITEMS = [
  { id: 1, emoji: '🗝️', name: 'Key', x: 20, y: 30, isTarget: false },
  { id: 2, emoji: '📜', name: 'Scroll', x: 70, y: 20, isTarget: false },
  { id: 3, emoji: '🪙', name: 'Coin', x: 45, y: 60, isTarget: false },
  { id: 4, emoji: '💎', name: 'Diamond', x: 80, y: 70, isTarget: false },
  { id: 5, emoji: '🧭', name: 'Compass', x: 15, y: 75, isTarget: false },
  { id: 6, emoji: '✨', name: 'Jhumka', x: 55, y: 45, isTarget: true }, // THE TARGET
  { id: 7, emoji: '🏺', name: 'Vase', x: 35, y: 15, isTarget: false },
  { id: 8, emoji: '🕯️', name: 'Candle', x: 88, y: 40, isTarget: false },
];

export default function FindItemGame({ onComplete }) {
  const [found, setFound] = useState(false);
  const [clicked, setClicked] = useState([]);
  const [hint, setHint] = useState('');

  const handleClick = (item) => {
    if (found) return;
    setClicked(prev => [...prev, item.id]);

    if (item.isTarget) {
      setFound(true);
      setTimeout(() => onComplete(), 800);
    } else {
      setHint(`That's a ${item.name}... Keep looking! ✨`);
      setTimeout(() => setHint(''), 1500);
    }
  };

  return (
    <div className="w-full max-w-md">
      <div className="relative h-[350px] bg-gradient-to-br from-purple-900 via-indigo-900 to-purple-800 rounded-2xl overflow-hidden border-2 border-purple-400 shadow-2xl">
        {/* Atmospheric elements */}
        <div className="absolute inset-0 opacity-20">
          {Array.from({ length: 15 }).map((_, i) => (
            <span
              key={i}
              className="absolute animate-twinkle text-xs"
              style={{
                left: `${Math.random() * 100}%`,
                top: `${Math.random() * 100}%`,
                animationDelay: `${Math.random() * 3}s`,
              }}
            >
              ⭐
            </span>
          ))}
        </div>

        {/* Title overlay */}
        <div className="absolute top-3 left-1/2 -translate-x-1/2 bg-black/40 backdrop-blur-sm rounded-full px-4 py-1 z-10">
          <span className="dancing-text text-sm text-yellow-300">
            Find the hidden treasure! ✨
          </span>
        </div>

        {/* Items */}
        {ITEMS.map(item => (
          <motion.button
            key={item.id}
            whileHover={{ scale: 1.3 }}
            whileTap={{ scale: 0.8 }}
            onClick={() => handleClick(item)}
            className={`absolute text-2xl sm:text-3xl cursor-pointer transition-all ${
              clicked.includes(item.id) && !item.isTarget ? 'opacity-30' : ''
            } ${found && item.isTarget ? 'text-4xl' : ''}`}
            style={{
              left: `${item.x}%`,
              top: `${item.y}%`,
              transform: 'translate(-50%, -50%)',
              filter: item.isTarget && !found ? 'brightness(0.7)' : 'none',
            }}
          >
            {item.emoji}
          </motion.button>
        ))}

        {/* Found animation */}
        <AnimatePresence>
          {found && (
            <motion.div
              initial={{ scale: 0, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              className="absolute inset-0 flex items-center justify-center bg-black/40 backdrop-blur-sm"
            >
              <motion.div
                animate={{ rotate: [0, 10, -10, 0], scale: [1, 1.2, 1] }}
                transition={{ repeat: 2, duration: 0.5 }}
                className="text-6xl"
              >
                ✨
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Hint */}
        <AnimatePresence>
          {hint && (
            <motion.div
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ opacity: 0 }}
              className="absolute bottom-4 left-1/2 -translate-x-1/2 bg-white/90 rounded-full px-4 py-2"
            >
              <span className="dancing-text text-sm text-purple-700">{hint}</span>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
      <p className="text-center dancing-text text-purple-400 mt-3 text-sm">
        Tap on objects to search... the treasure glows faintly ✨
      </p>
    </div>
  );
}
