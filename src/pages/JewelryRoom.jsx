import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useGame } from '../context/GameContext';
import PageWrapper, { BackToMap } from '../components/PageWrapper';
import PuzzleGame from '../games/PuzzleGame';
import GiftReveal from '../components/GiftReveal';

export default function JewelryRoom() {
  const navigate = useNavigate();
  const { completeRoom, isRoomCompleted } = useGame();
  const [gameComplete, setGameComplete] = useState(false);
  const [showGift, setShowGift] = useState(false);
  const completed = isRoomCompleted('jewelry-room');

  const handleGameComplete = () => {
    setGameComplete(true);
    setShowGift(true);
    completeRoom('jewelry-room', { emoji: '💍', title: 'Silver Bangles' });
  };

  return (
    <PageWrapper className="bg-gradient-to-b from-yellow-100 via-amber-50 to-yellow-200">
      <BackToMap />

      {/* Floating sparkles */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {Array.from({ length: 10 }).map((_, i) => (
          <motion.span
            key={i}
            className="absolute text-lg animate-twinkle"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              animationDelay: `${Math.random() * 3}s`,
            }}
          >
            ✨
          </motion.span>
        ))}
      </div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-center z-10"
      >
        <h1 className="storybook-title text-4xl sm:text-5xl mb-2">💍 The Royal Jewelry Room</h1>
        <p className="dancing-text text-lg text-amber-700 mb-6">
          Solve the jewel puzzle to unlock the treasure!
        </p>

        {completed && !showGift ? (
          <div className="text-center">
            <p className="text-6xl mb-4">💍</p>
            <p className="dancing-text text-xl text-amber-600 mb-6">You've already collected this treasure!</p>
            <button onClick={() => navigate('/map')} className="glow-btn">
              Back to Castle →
            </button>
          </div>
        ) : (
          <PuzzleGame onComplete={handleGameComplete} />
        )}
      </motion.div>

      {showGift && (
        <GiftReveal
          emoji="💍"
          title="Silver Bangles"
          message="Because every princess deserves sparkle ✨"
          onContinue={() => navigate('/map')}
        />
      )}
    </PageWrapper>
  );
}
