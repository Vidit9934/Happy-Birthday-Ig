import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { useGame } from '../context/GameContext';
import PageWrapper from '../components/PageWrapper';

const rooms = [
  { id: 'rose-garden', label: '🌹 Rose Garden', path: '/rose-garden', row: 1, col: 1, color: 'from-pink-300 to-rose-400' },
  { id: 'panda-forest', label: '🐼 Panda Forest', path: '/panda-forest', row: 1, col: 2, color: 'from-green-300 to-emerald-400' },
  { id: 'jewelry-room', label: '💍 Jewelry Room', path: '/jewelry-room', row: 2, col: 1, color: 'from-yellow-300 to-amber-400' },
  { id: 'treasure-room', label: '✨ Treasure Room', path: '/treasure-room', row: 2, col: 2, color: 'from-purple-300 to-violet-400' },
  { id: 'video-page', label: '🎥 Castle Hall', path: '/video', row: 3, col: 1, color: 'from-blue-300 to-indigo-400' },
  { id: 'final-gift', label: '👑 Throne Room', path: '/final-gift', row: 3, col: 2, color: 'from-pink-400 to-purple-500' },
];

export default function CastleMap() {
  const navigate = useNavigate();
  const { isRoomUnlocked, isRoomCompleted } = useGame();

  return (
    <PageWrapper>
      {/* Title */}
      <motion.div
        initial={{ y: -30, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        className="text-center mb-8"
      >
        <h1 className="storybook-title text-4xl sm:text-6xl mb-2">🏰 The Enchanted Castle</h1>
        <p className="dancing-text text-lg text-purple-600">Choose your next room, Princess...</p>
      </motion.div>

      {/* Castle Map Grid */}
      <div className="grid grid-cols-2 gap-4 sm:gap-6 max-w-lg w-full">
        {rooms.map((room, i) => {
          const unlocked = isRoomUnlocked(room.id);
          const completed = isRoomCompleted(room.id);
          return (
            <motion.button
              key={room.id}
              initial={{ scale: 0, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ delay: 0.2 + i * 0.15, type: 'spring', stiffness: 150 }}
              whileHover={unlocked ? { scale: 1.08, y: -4 } : {}}
              whileTap={unlocked ? { scale: 0.95 } : {}}
              onClick={() => unlocked && navigate(room.path)}
              className={`relative rounded-2xl p-6 sm:p-8 text-center shadow-lg transition-all border-2 ${
                completed
                  ? `bg-gradient-to-br ${room.color} border-white/50 text-white`
                  : unlocked
                    ? `bg-gradient-to-br ${room.color} border-white/50 text-white cursor-pointer hover:shadow-xl`
                    : 'bg-gray-200 border-gray-300 text-gray-400 cursor-not-allowed opacity-60'
              }`}
            >
              {completed && (
                <span className="absolute top-2 right-2 text-xl">✅</span>
              )}
              {!unlocked && (
                <span className="absolute top-2 right-2 text-xl">🔒</span>
              )}
              <div className="text-3xl sm:text-4xl mb-2">
                {room.label.split(' ')[0]}
              </div>
              <p className="dancing-text text-sm sm:text-base font-bold">
                {room.label.split(' ').slice(1).join(' ')}
              </p>
            </motion.button>
          );
        })}
      </div>

      {/* Legend */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5 }}
        className="mt-8 flex gap-6 text-sm dancing-text text-purple-600"
      >
        <span>✅ Completed</span>
        <span>🔒 Locked</span>
        <span>✨ Available</span>
      </motion.div>
    </PageWrapper>
  );
}
