import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';

const EMOJIS = ['🌹', '❤️', '🐼', '💖', '👑', '💎', '🦋', '🌸'];

function shuffleArray(arr) {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

export default function MemoryGame({ onComplete }) {
  const [cards, setCards] = useState([]);
  const [flipped, setFlipped] = useState([]);
  const [matched, setMatched] = useState([]);
  const [disabled, setDisabled] = useState(false);

  useEffect(() => {
    const pairs = EMOJIS.flatMap((e, i) => [
      { id: i * 2, emoji: e },
      { id: i * 2 + 1, emoji: e },
    ]);
    setCards(shuffleArray(pairs));
  }, []);

  useEffect(() => {
    if (matched.length === EMOJIS.length * 2 && matched.length > 0) {
      setTimeout(() => onComplete(), 800);
    }
  }, [matched]);

  const handleFlip = (index) => {
    if (disabled || flipped.includes(index) || matched.includes(index)) return;

    const newFlipped = [...flipped, index];
    setFlipped(newFlipped);

    if (newFlipped.length === 2) {
      setDisabled(true);
      const [first, second] = newFlipped;
      if (cards[first].emoji === cards[second].emoji) {
        setMatched(prev => [...prev, first, second]);
        setFlipped([]);
        setDisabled(false);
      } else {
        setTimeout(() => {
          setFlipped([]);
          setDisabled(false);
        }, 800);
      }
    }
  };

  return (
    <div className="w-full max-w-md">
      <div className="grid grid-cols-4 gap-3">
        {cards.map((card, index) => {
          const isFlipped = flipped.includes(index) || matched.includes(index);
          return (
            <motion.div
              key={card.id}
              whileTap={{ scale: 0.95 }}
              onClick={() => handleFlip(index)}
              className="card-flip aspect-square cursor-pointer"
            >
              <div className={`card-inner ${isFlipped ? 'flipped' : ''}`}>
                <div className="card-front shadow-md">
                  <span className="text-2xl">👑</span>
                </div>
                <div className="card-back shadow-md border-2 border-pink-200">
                  <motion.span
                    initial={{ scale: 0 }}
                    animate={{ scale: isFlipped ? 1 : 0 }}
                    className="text-3xl"
                  >
                    {card.emoji}
                  </motion.span>
                </div>
              </div>
            </motion.div>
          );
        })}
      </div>
      <p className="text-center dancing-text text-purple-600 mt-4">
        Matched: {matched.length / 2} / {EMOJIS.length}
      </p>
    </div>
  );
}
