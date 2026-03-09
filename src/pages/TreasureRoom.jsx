import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useGame } from '../context/GameContext';
import PageWrapper, { BackToMap } from '../components/PageWrapper';
import FindItemGame from '../games/FindItemGame';
import GiftReveal from '../components/GiftReveal';

export default function TreasureRoom() {
  const navigate = useNavigate();
  const { completeRoom, isRoomCompleted } = useGame();
  const [gameComplete, setGameComplete] = useState(false);
  const [showGift, setShowGift] = useState(false);
  const completed = isRoomCompleted('treasure-room');

  const handleGameComplete = () => {
    setGameComplete(true);
    setShowGift(true);
    completeRoom('treasure-room', { emoji: '✨', title: 'Silver Jhumka' });
  };

  return (
    <PageWrapper className="bg-gradient-to-b from-purple-200 via-indigo-100 to-purple-200">
      <BackToMap />

      {/* Mystery atmosphere */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {Array.from({ length: 12 }).map((_, i) => (
          <motion.span
            key={i}
            className="absolute text-sm animate-twinkle opacity-40"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              animationDelay: `${Math.random() * 4}s`,
            }}
          >
            {['⭐', '✨', '🌟', '💫'][i % 4]}
          </motion.span>
        ))}
      </div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-center z-10"
      >
        <h1 className="storybook-title text-4xl sm:text-5xl mb-2">✨ The Hidden Treasure Room</h1>
        <p className="dancing-text text-lg text-purple-600 mb-6">
          Find the hidden treasure among the ancient artifacts...
        </p>

        {completed && !showGift ? (
          <div className="text-center">
            <p className="text-6xl mb-4">✨</p>
            <p className="dancing-text text-xl text-purple-600 mb-6">You've already collected this treasure!</p>
            <button onClick={() => navigate('/map')} className="glow-btn">
              Back to Castle →
            </button>
          </div>
        ) : (
          <FindItemGame onComplete={handleGameComplete} />
        )}
      </motion.div>

      {showGift && (
        <GiftReveal
          emoji="✨"
          title="Silver Jhumka"
          message="A little treasure for the princess ✨"
          onContinue={() => navigate('/map')}
        />
      )}
    </PageWrapper>
  );
}
