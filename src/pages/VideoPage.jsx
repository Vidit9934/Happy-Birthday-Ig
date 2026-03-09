import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useGame } from '../context/GameContext';
import PageWrapper, { BackToMap } from '../components/PageWrapper';
import TypewriterText from '../components/TypewriterText';

export default function VideoPage() {
  const navigate = useNavigate();
  const { completeRoom, isRoomCompleted } = useGame();
  const [showVideo, setShowVideo] = useState(false);
  const completed = isRoomCompleted('video-page');

  const handleContinue = () => {
    if (!completed) {
      completeRoom('video-page', { emoji: '🎥', title: 'Birthday Wishes' });
    }
    navigate('/map');
  };

  return (
    <PageWrapper className="bg-gradient-to-b from-blue-100 via-indigo-50 to-purple-100">
      <BackToMap />

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1 }}
        className="text-center z-10 max-w-2xl mx-auto"
      >
        {!showVideo ? (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1.5 }}
          >
            <motion.p
              className="storybook-title text-3xl sm:text-5xl mb-6"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.5 }}
            >
              But wait...
            </motion.p>

            <motion.p
              className="dancing-text text-xl sm:text-2xl text-purple-600 mb-8"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 2 }}
            >
              <TypewriterText
                text="Some people have something to say to you ❤️"
                delay={2.5}
              />
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 5 }}
            >
              <button
                onClick={() => setShowVideo(true)}
                className="glow-btn text-xl px-10 py-4"
              >
                🎥 Play Birthday Wishes
              </button>
            </motion.div>
          </motion.div>
        ) : (
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5 }}
          >
            <h2 className="storybook-title text-3xl sm:text-4xl mb-6">🎥 Birthday Wishes</h2>
            
            {/* Video placeholder - replace src with actual video */}
            <div className="relative rounded-2xl overflow-hidden shadow-2xl border-4 border-pink-200 bg-black aspect-video mb-6">
              <video
                controls
                autoPlay
                className="w-[350px] h-[600px] mx-auto rounded-2xl object-contain bg-black"
                poster=""
              >
                <source src="/video/birthday.mp4" type="video/mp4" />
                Your browser does not support the video tag.
              </video>
            </div>

            <p className="dancing-text text-lg text-purple-600 mb-6">
              Happy Birthday from everyone who loves you ❤️
            </p>

            <button onClick={handleContinue} className="glow-btn">
              Continue to the Throne Room →
            </button>
          </motion.div>
        )}
      </motion.div>
    </PageWrapper>
  );
}
