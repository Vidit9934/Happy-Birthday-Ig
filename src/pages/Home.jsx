import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import PageWrapper from '../components/PageWrapper';
import TypewriterText from '../components/TypewriterText';

export default function Home() {
  const navigate = useNavigate();

  return (
    <PageWrapper>
      {/* Decorative castle bg */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-10 left-1/2 -translate-x-1/2 text-[120px] sm:text-[180px] opacity-20">🏰</div>
      </div>

      <motion.div
        className="text-center z-10"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1.5 }}
      >
        {/* Crown */}
        <motion.div
          initial={{ y: -60, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.3, type: 'spring', stiffness: 100 }}
          className="text-7xl sm:text-8xl mb-4"
        >
          👑
        </motion.div>

        {/* Title */}
        <motion.h1
          initial={{ scale: 0.5, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ delay: 0.6, duration: 0.8 }}
          className="storybook-title text-5xl sm:text-7xl lg:text-8xl mb-4"
        >
          The Princess
        </motion.h1>
        <motion.h2
          initial={{ scale: 0.5, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ delay: 0.9, duration: 0.8 }}
          className="storybook-title text-4xl sm:text-6xl lg:text-7xl mb-8"
        >
          Birthday Quest
        </motion.h2>

        {/* Subtitle */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.5 }}
          className="mb-10"
        >
          <p className="dancing-text text-xl sm:text-2xl text-purple-700 mb-2">
            <TypewriterText text="A magical adventure awaits you, Princess..." delay={1.8} />
          </p>
          <p className="dancing-text text-lg text-pink-500 mt-4">
            <TypewriterText text="Explore the enchanted castle and unlock your royal treasures ✨" delay={3.5} />
          </p>
        </motion.div>

        {/* Enter Button */}
        <motion.div
          initial={{ y: 40, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 5.5, duration: 0.8 }}
        >
          <button
            onClick={() => navigate('/map')}
            className="glow-btn text-xl sm:text-2xl px-12 py-5"
          >
            ✨ Enter the Castle ✨
          </button>
        </motion.div>

        {/* Decorative row */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 6 }}
          className="mt-12 flex justify-center gap-3 text-3xl"
        >
          {['🌹', '🐼', '💍', '✨', '🎁'].map((e, i) => (
            <motion.span
              key={i}
              animate={{ y: [0, -8, 0] }}
              transition={{ repeat: Infinity, duration: 2, delay: i * 0.3 }}
            >
              {e}
            </motion.span>
          ))}
        </motion.div>
      </motion.div>
    </PageWrapper>
  );
}
