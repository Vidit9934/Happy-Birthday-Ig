import { motion } from 'framer-motion';

export default function TypewriterText({ text, className = '', delay = 0 }) {
  const words = text.split('');
  
  return (
    <motion.span className={className}>
      {words.map((char, i) => (
        <motion.span
          key={i}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: delay + i * 0.05, duration: 0.1 }}
        >
          {char}
        </motion.span>
      ))}
    </motion.span>
  );
}
