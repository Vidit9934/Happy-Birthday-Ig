import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Confetti from 'react-confetti';
import { useNavigate } from 'react-router-dom';
import PageWrapper, { BackToMap } from '../components/PageWrapper';
import TypewriterText from '../components/TypewriterText';

const stages = ['idle', 'shake', 'open', 'burst', 'reveal', 'finale'];

export default function FinalGift() {
  const navigate = useNavigate();
  const [stage, setStage] = useState('idle');
  const [showConfetti, setShowConfetti] = useState(false);

  const startSequence = () => {
    setStage('shake');
    setTimeout(() => setStage('open'), 1500);
    setTimeout(() => {
      setStage('burst');
      setShowConfetti(true);
    }, 2500);
    setTimeout(() => setStage('reveal'), 3500);
    setTimeout(() => setStage('finale'), 5000);
    setTimeout(() => setShowConfetti(false), 10000);
  };

  return (
    <PageWrapper className="bg-gradient-to-b from-pink-200 via-purple-100 to-yellow-100">
      <BackToMap />

      {showConfetti && (
        <Confetti
          numberOfPieces={500}
          recycle={true}
          colors={['#ec4899', '#8b5cf6', '#fbbf24', '#f9a8d4', '#c4b5fd', '#fde68a']}
        />
      )}

      {/* Golden sparkles background */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {Array.from({ length: 20 }).map((_, i) => (
          <motion.span
            key={i}
            className="absolute animate-twinkle"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              fontSize: `${10 + Math.random() * 20}px`,
              animationDelay: `${Math.random() * 3}s`,
            }}
          >
            {['✨', '⭐', '🌟', '💫'][i % 4]}
          </motion.span>
        ))}
      </div>

      <div className="text-center z-10">
        {/* Title */}
        <motion.h1
          initial={{ opacity: 0, y: -30 }}
          animate={{ opacity: 1, y: 0 }}
          className="storybook-title text-4xl sm:text-6xl mb-8"
        >
          👑 The Throne Room
        </motion.h1>

        <AnimatePresence mode="wait">
          {/* IDLE — showing chest */}
          {(stage === 'idle') && (
            <motion.div
              key="idle"
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              exit={{ scale: 0 }}
              transition={{ type: 'spring', stiffness: 120 }}
              className="flex flex-col items-center"
            >
              <motion.div
                animate={{ y: [0, -10, 0] }}
                transition={{ repeat: Infinity, duration: 2 }}
                className="text-[100px] sm:text-[140px] mb-6 cursor-pointer"
                onClick={startSequence}
              >
                🎁
              </motion.div>
              <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.5 }}
                className="dancing-text text-xl text-purple-600"
              >
                A royal treasure awaits... Tap to open! ✨
              </motion.p>
            </motion.div>
          )}

          {/* SHAKE */}
          {stage === 'shake' && (
            <motion.div
              key="shake"
              className="flex flex-col items-center"
            >
              <motion.div
                animate={{
                  rotate: [0, -5, 5, -5, 5, -3, 3, 0],
                  scale: [1, 1.05, 1, 1.05, 1],
                }}
                transition={{ duration: 1.5, repeat: Infinity }}
                className="text-[100px] sm:text-[140px] mb-6"
              >
                🎁
              </motion.div>
              <p className="dancing-text text-xl text-purple-600 animate-pulse">
                Something magical is happening... ✨
              </p>
            </motion.div>
          )}

          {/* OPEN */}
          {stage === 'open' && (
            <motion.div
              key="open"
              initial={{ scale: 1.2 }}
              animate={{ scale: 1 }}
              className="flex flex-col items-center"
            >
              <motion.div
                animate={{ scale: [1, 1.3, 1] }}
                transition={{ duration: 0.8 }}
                className="text-[100px] sm:text-[140px] mb-6"
              >
                📦
              </motion.div>
              <p className="dancing-text text-xl text-yellow-600">
                The chest is opening...!
              </p>
            </motion.div>
          )}

          {/* BURST */}
          {stage === 'burst' && (
            <motion.div
              key="burst"
              initial={{ scale: 0 }}
              animate={{ scale: [0, 2, 1.5] }}
              transition={{ duration: 1 }}
              className="flex flex-col items-center"
            >
              <div className="relative">
                <motion.div
                  animate={{ scale: [1, 1.5, 0], opacity: [1, 0.8, 0] }}
                  transition={{ duration: 1.5 }}
                  className="text-[150px] sm:text-[200px] text-yellow-400 absolute inset-0 flex items-center justify-center"
                >
                  💥
                </motion.div>
                <div className="text-[100px] sm:text-[140px]">✨</div>
              </div>
            </motion.div>
          )}

          {/* REVEAL */}
          {stage === 'reveal' && (
            <motion.div
              key="reveal"
              initial={{ scale: 0, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ type: 'spring', stiffness: 100, damping: 10 }}
              className="flex flex-col items-center"
            >
              <motion.div
                animate={{ rotate: [0, 5, -5, 0], scale: [1, 1.1, 1] }}
                transition={{ repeat: Infinity, duration: 3 }}
                className="mb-4"
              >
                <div className="text-[80px] sm:text-[120px] drop-shadow-2xl">💨</div>
                <div className="text-4xl sm:text-5xl -mt-4">✨</div>
              </motion.div>
              <motion.h2
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.5 }}
                className="storybook-title text-3xl sm:text-5xl mb-2"
              >
                Dyson Hair Dryer
              </motion.h2>
              <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 1 }}
                className="dancing-text text-lg text-purple-500"
              >
                The royal treasure is yours! 👑
              </motion.p>
            </motion.div>
          )}

          {/* FINALE */}
          {stage === 'finale' && (
            <motion.div
              key="finale"
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1 }}
              className="flex flex-col items-center max-w-lg mx-auto"
            >
              <motion.div
                animate={{ rotate: [0, 5, -5, 0], scale: [1, 1.05, 1] }}
                transition={{ repeat: Infinity, duration: 4 }}
                className="mb-6"
              >
                <div className="text-[80px] sm:text-[100px]">💨</div>
              </motion.div>

              <motion.h2
                className="storybook-title text-4xl sm:text-6xl mb-4"
              >
                🎁 Dyson Hair Dryer
              </motion.h2>

              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.5 }}
                className="bg-white/60 backdrop-blur-sm rounded-3xl p-8 shadow-xl border-2 border-pink-200 mb-6"
              >
                <p className="storybook-title text-3xl sm:text-4xl mb-4">
                  Happy Birthday Princess ❤️
                </p>
                <p className="dancing-text text-xl text-purple-600 leading-relaxed">
                  <TypewriterText
                    text="You deserve the best. Every moment with you is magical. This little adventure was made just for you, because you are the most special princess in the whole world. 👑✨"
                    delay={0.5}
                  />
                </p>
              </motion.div>

              {/* Collected Gifts Summary */}
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 2 }}
                className="mb-6"
              >
                <p className="dancing-text text-lg text-purple-500 mb-3">Your Royal Treasures:</p>
                <div className="flex gap-4 justify-center text-4xl">
                  {['🌹', '🐼', '💍', '✨', '🎥', '💨'].map((e, i) => (
                    <motion.span
                      key={i}
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      transition={{ delay: 2.5 + i * 0.2, type: 'spring' }}
                    >
                      {e}
                    </motion.span>
                  ))}
                </div>
              </motion.div>

              <motion.button
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 4 }}
                onClick={() => navigate('/map')}
                className="glow-btn"
              >
                🏰 Back to Castle
              </motion.button>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </PageWrapper>
  );
}
