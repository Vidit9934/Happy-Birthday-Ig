import { motion, AnimatePresence } from 'framer-motion';
import { useState } from 'react';
import Confetti from 'react-confetti';

export default function GiftReveal({ emoji, title, message, onContinue }) {
  const [revealed, setRevealed] = useState(false);
  const [showConfetti, setShowConfetti] = useState(false);

  const handleReveal = () => {
    setRevealed(true);
    setShowConfetti(true);
    setTimeout(() => setShowConfetti(false), 5000);
  };

  return (
    <div className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center z-[100]">
      {showConfetti && <Confetti numberOfPieces={300} recycle={false} colors={['#ec4899', '#8b5cf6', '#fbbf24', '#f9a8d4', '#c4b5fd']} />}
      
      <motion.div
        initial={{ scale: 0, rotate: -10 }}
        animate={{ scale: 1, rotate: 0 }}
        transition={{ type: 'spring', stiffness: 200, damping: 15 }}
        className="bg-gradient-to-br from-pink-100 via-purple-50 to-yellow-50 rounded-3xl p-10 max-w-md mx-4 text-center shadow-2xl border-2 border-pink-200"
      >
        <AnimatePresence mode="wait">
          {!revealed ? (
            <motion.div key="box" exit={{ scale: 0 }}>
              <motion.div
                animate={{ y: [0, -8, 0] }}
                transition={{ repeat: Infinity, duration: 1.5 }}
                className="text-7xl mb-6 cursor-pointer"
                onClick={handleReveal}
              >
                🎁
              </motion.div>
              <p className="dancing-text text-xl text-purple-700">Tap to reveal your gift!</p>
            </motion.div>
          ) : (
            <motion.div
              key="gift"
              initial={{ scale: 0, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ type: 'spring', stiffness: 150 }}
            >
              <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: [0, 1.3, 1] }}
                transition={{ duration: 0.8 }}
                className="text-8xl mb-4"
              >
                {emoji}
              </motion.div>
              <h3 className="storybook-title text-3xl mb-3">{title}</h3>
              <p className="dancing-text text-lg text-purple-600 mb-6">{message}</p>
              <button onClick={onContinue} className="glow-btn">
                Continue Adventure →
              </button>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>
    </div>
  );
}
