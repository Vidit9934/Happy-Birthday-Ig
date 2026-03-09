import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useGame } from '../context/GameContext';
import PageWrapper, { BackToMap } from '../components/PageWrapper';
import CatchHeartsGame from '../games/CatchHeartsGame';
import GiftReveal from '../components/GiftReveal';

export default function PandaForest() {
  const navigate = useNavigate();
  const { completeRoom, isRoomCompleted } = useGame();
  const [gameComplete, setGameComplete] = useState(false);
  const [showGift, setShowGift] = useState(false);
  const completed = isRoomCompleted('panda-forest');

  const handleGameComplete = () => {
    setGameComplete(true);
    setShowGift(true);
    completeRoom('panda-forest', { emoji: '🐼', title: 'Glowing Panda' });
  };

  return (
    <PageWrapper className="bg-gradient-to-b from-green-100 via-emerald-50 to-green-200">
      <BackToMap />

      {/* Floating bamboo/hearts */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {Array.from({ length: 6 }).map((_, i) => (
          <motion.span
            key={i}
            className="absolute text-2xl opacity-30"
            initial={{ x: `${Math.random() * 100}vw`, y: -20 }}
            animate={{ y: '110vh', rotate: [0, 20, -20, 0] }}
            transition={{ duration: 10 + Math.random() * 5, repeat: Infinity, delay: i * 1.5 }}
          >
            {i % 2 === 0 ? '🎋' : '💚'}
          </motion.span>
        ))}
      </div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-center z-10"
      >
        <h1 className="storybook-title text-4xl sm:text-5xl mb-2">🐼 The Panda Forest</h1>
        <p className="dancing-text text-lg text-green-700 mb-6">
          Catch 10 falling hearts to unlock the treasure!
        </p>

        {completed && !showGift ? (
          <div className="text-center">
            <p className="text-6xl mb-4">🐼</p>
            <p className="dancing-text text-xl text-green-600 mb-6">You've already collected this treasure!</p>
            <button onClick={() => navigate('/map')} className="glow-btn">
              Back to Castle →
            </button>
          </div>
        ) : (
          <CatchHeartsGame onComplete={handleGameComplete} />
        )}
      </motion.div>

      {showGift && (
        <GiftReveal
          emoji="🐼"
          title="A Glowing Panda"
          message="Something cute, just like you 🐼"
          onContinue={() => navigate('/map')}
        />
      )}
    </PageWrapper>
  );
}
