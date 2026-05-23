import { useEffect } from 'react';
import { motion } from 'framer-motion';

export default function Preloader({ onComplete }) {
  useEffect(() => {
    // End the preloader after 1.5 seconds
    const timer = setTimeout(() => {
      if (onComplete) onComplete();
    }, 1500);

    return () => clearTimeout(timer);
  }, [onComplete]);

  return (
    <motion.div
      className="preloader"
      initial={{ opacity: 1 }}
      exit={{ 
        opacity: 0,
        y: -20,
        filter: 'blur(10px)',
        transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] }
      }}
    >
      <h1 className="preloader-title">Nikhila Patnaik</h1>
      <p className="preloader-subtitle">Machine Learning Engineer</p>
      <div className="preloader-bar-container">
        <div className="preloader-bar"></div>
      </div>
    </motion.div>
  );
}
