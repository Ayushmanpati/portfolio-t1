import { useEffect, useState } from 'react';
import { motion, useMotionValue, useSpring } from 'framer-motion';

export default function VisualOrb() {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const [isHovered, setIsHovered] = useState(false);

  // Smooth spring animations for mouse movement
  const springConfig = { stiffness: 60, damping: 25, mass: 1 };
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const smoothX = useSpring(mouseX, springConfig);
  const smoothY = useSpring(mouseY, springConfig);

  useEffect(() => {
    const handleMouseMove = (e) => {
      // Calculate mouse position relative to center of screen
      const { innerWidth, innerHeight } = window;
      const x = (e.clientX - innerWidth / 2) / 30; // Max 30px offset
      const y = (e.clientY - innerHeight / 2) / 30;
      setMousePosition({ x, y });
      
      mouseX.set(x);
      mouseY.set(y);
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, [mouseX, mouseY]);

  return (
    <div 
      className="orb-container"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {/* SVG Blur Filter container */}
      <svg 
        style={{
          position: 'absolute',
          width: '100%',
          height: '100%',
          overflow: 'visible',
          zIndex: 1,
        }}
        viewBox="0 0 400 400"
      >
        <defs>
          <filter id="soft-blur" x="-50%" y="-50%" width="200%" height="200%">
            <feGaussianBlur stdDeviation="65" result="blur" />
            <feColorMatrix 
              type="matrix" 
              values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 18 -7" 
            />
          </filter>
        </defs>

        <g filter="url(#soft-blur)">
          {/* Main animated orb base */}
          <motion.circle
            cx="200"
            cy="200"
            r={isHovered ? 85 : 75}
            fill="#d0dbe5"
            animate={{
              x: [0, 15, -10, 5, 0],
              y: [0, -20, 15, -10, 0],
              scale: [1, 1.05, 0.95, 1.02, 1],
            }}
            transition={{
              duration: 10,
              repeat: Infinity,
              ease: 'easeInOut',
            }}
          />

          {/* Morphing accent circle 1 */}
          <motion.circle
            cx="250"
            cy="170"
            r="60"
            fill="#e2e8f0"
            animate={{
              x: [0, -25, 20, -10, 0],
              y: [0, 20, -15, 25, 0],
              scale: [1, 0.9, 1.1, 0.95, 1],
            }}
            transition={{
              duration: 8,
              repeat: Infinity,
              ease: 'easeInOut',
            }}
          />

          {/* Morphing accent circle 2 */}
          <motion.circle
            cx="150"
            cy="230"
            r="65"
            fill="#e6ecf2"
            animate={{
              x: [0, 20, -15, 10, 0],
              y: [0, -15, 25, -20, 0],
              scale: [1, 1.1, 0.9, 1.05, 1],
            }}
            transition={{
              duration: 12,
              repeat: Infinity,
              ease: 'easeInOut',
            }}
          />

          {/* Muted background center glow */}
          <circle cx="200" cy="200" r="110" fill="rgba(241, 245, 249, 0.4)" />
        </g>
      </svg>

      {/* Lightweight overlay canvas/mesh detail representing clean intelligence */}
      <motion.div
        style={{
          position: 'absolute',
          width: '280px',
          height: '280px',
          border: '1px solid rgba(74, 93, 110, 0.05)',
          borderRadius: '50%',
          display: 'flex',
          justifyContent: 'center',
          alignItems: 'center',
          x: smoothX,
          y: smoothY,
          zIndex: 2,
        }}
        animate={{ rotate: 360 }}
        transition={{ duration: 40, repeat: Infinity, ease: 'linear' }}
      >
        {/* Subtle geometric grid circle inside for a research lab aesthetic */}
        <div 
          style={{
            width: '80%',
            height: '80%',
            border: '1px dashed rgba(74, 93, 110, 0.08)',
            borderRadius: '50%',
            position: 'relative',
          }}
        >
          {/* Inner ring */}
          <div 
            style={{
              position: 'absolute',
              top: '50%',
              left: '50%',
              transform: 'translate(-50%, -50%)',
              width: '60%',
              height: '60%',
              border: '1px solid rgba(74, 93, 110, 0.04)',
              borderRadius: '50%',
            }}
          />
          {/* Subtle axis lines */}
          <div 
            style={{
              position: 'absolute',
              top: '50%',
              left: '0',
              right: '0',
              height: '1px',
              background: 'linear-gradient(to right, transparent, rgba(74, 93, 110, 0.06) 50%, transparent)',
            }}
          />
          <div 
            style={{
              position: 'absolute',
              left: '50%',
              top: '0',
              bottom: '0',
              width: '1px',
              background: 'linear-gradient(to bottom, transparent, rgba(74, 93, 110, 0.06) 50%, transparent)',
            }}
          />
        </div>
      </motion.div>
    </div>
  );
}
