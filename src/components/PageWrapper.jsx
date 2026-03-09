import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';

const pageVariants = {
  initial: { opacity: 0, y: 40 },
  animate: { opacity: 1, y: 0, transition: { duration: 0.6 } },
  exit: { opacity: 0, y: -40, transition: { duration: 0.3 } },
};

export default function PageWrapper({ children, className = '' }) {
  return (
    <motion.div
      variants={pageVariants}
      initial="initial"
      animate="animate"
      exit="exit"
      className={`min-h-screen flex flex-col items-center justify-center px-4 py-8 relative ${className}`}
    >
      {children}
    </motion.div>
  );
}

export function BackToMap() {
  const navigate = useNavigate();
  return (
    <button
      onClick={() => navigate('/map')}
      className="fixed top-4 left-4 z-50 bg-white/80 backdrop-blur-sm rounded-full px-4 py-2 text-purple-700 font-semibold shadow-lg hover:bg-white transition dancing-text text-lg"
    >
      🗺️ Castle Map
    </button>
  );
}
