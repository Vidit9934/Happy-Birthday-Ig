import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useGame } from '../context/GameContext';
import PageWrapper, { BackToMap } from '../components/PageWrapper';
import MemoryGame from '../games/MemoryGame';
import GiftReveal from '../components/GiftReveal';

export default function RoseGarden() {
  const navigate = useNavigate();
  const { completeRoom, isRoomCompleted } = useGame();
  const [gameComplete, setGameComplete] = useState(false);
  const [showGift, setShowGift] = useState(false);
  const completed = isRoomCompleted('rose-garden');

  const handleGameComplete = () => {
    setGameComplete(true);
    setShowGift(true);
    completeRoom('rose-garden', { emoji: '🌹', title: 'A Rose' });
  };

  return (
    <PageWrapper className="bg-gradient-to-b from-pink-100 via-rose-50 to-pink-200">
      <BackToMap />

      {/* Floating petals */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {Array.from({ length: 8 }).map((_, i) => (
          <motion.span
            key={i}
            className="absolute text-xl opacity-40"
            initial={{ x: `${Math.random() * 100}vw`, y: -20 }}
            animate={{ y: '110vh', x: `${Math.random() * 100}vw`, rotate: 360 }}
            transition={{ duration: 8 + Math.random() * 5, repeat: Infinity, delay: i * 1.2 }}
          >
            🌸
          </motion.span>
        ))}
      </div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-center z-10"
      >
        <h1 className="storybook-title text-4xl sm:text-5xl mb-2">🌹 The Rose Garden</h1>
        <p className="dancing-text text-lg text-pink-600 mb-6">
          Match all the cards to unlock the first treasure...
        </p>

        {completed && !showGift ? (
          <div className="text-center">
            <p className="text-6xl mb-4">🌹</p>
            <p className="dancing-text text-xl text-pink-600 mb-6">You've already collected this treasure!</p>
            <button onClick={() => navigate('/map')} className="glow-btn">
              Back to Castle →
            </button>
          </div>
        ) : (
          <MemoryGame onComplete={handleGameComplete} />
        )}
      </motion.div>

      {showGift && (
        <GiftReveal
          emoji="🌹"
          title="A Beautiful Rose"
          message="For the most beautiful girl 🌹"
          onContinue={() => navigate('/map')}
        />
      )}
    </PageWrapper>
  );
}
