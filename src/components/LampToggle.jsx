import { useState, useRef } from 'react';
import { motion, useMotionValue, useSpring, useTransform, AnimatePresence } from 'framer-motion';
import { useApp } from '../context/AppContext';

const LampToggle = () => {
  const { darkMode, toggleDarkMode } = useApp();
  const [isDragging, setIsDragging] = useState(false);
  const [isToggling, setIsToggling] = useState(false);
  const [wasLightMode, setWasLightMode] = useState(!darkMode);
  const containerRef = useRef(null);
  
  // Motion values for drag
  const y = useMotionValue(0);
  const springY = useSpring(y, { stiffness: 400, damping: 35 });
  
  // Transform for rotation (lamp swings slightly when pulled)
  const rotate = useTransform(springY, [0, 50], [0, 10]);
  
  // Threshold for toggling (pull down 35px to toggle)
  const PULL_THRESHOLD = 35;
  const MAX_PULL = 50;

  const handleDragEnd = () => {
    setIsDragging(false);
    
    // Check if pulled enough to toggle
    const currentY = y.get();
    if (currentY > PULL_THRESHOLD) {
      // Track if we're going from light to dark (for dimming effect)
      const goingToDark = !darkMode;
      setWasLightMode(goingToDark);
      setIsToggling(true);
      toggleDarkMode();
      
      // Reset after animation completes
      setTimeout(() => {
        y.set(0);
        setIsToggling(false);
        setWasLightMode(!darkMode);
      }, 800);
    } else {
      // Spring back to original position
      y.set(0);
    }
  };

  const handleClick = (e) => {
    // Click also toggles (accessibility)
    e.stopPropagation();
    if (!isDragging && !isToggling) {
      // Track if we're going from light to dark (for dimming effect)
      const goingToDark = !darkMode;
      setWasLightMode(goingToDark);
      setIsToggling(true);
      toggleDarkMode();
      setTimeout(() => {
        setIsToggling(false);
        setWasLightMode(!darkMode);
      }, 600);
    }
  };

  // Calculate cord length based on pull
  const cordLength = useTransform(springY, [0, MAX_PULL], [32, 82]);

  return (
    <>
      <div 
        ref={containerRef}
        className="relative flex items-start justify-center h-14 w-12 cursor-pointer select-none"
        onClick={handleClick}
        role="button"
        aria-label="Toggle dark mode"
        tabIndex={0}
        onKeyDown={(e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            handleClick(e);
          }
        }}
      >
        {/* Ceiling attachment point - hook/ring */}
        <div className="absolute top-0 left-1/2 transform -translate-x-1/2">
          <svg width="16" height="8" viewBox="0 0 16 8" className="text-brown-500 dark:text-beige-500">
            <path
              d="M8 0C6 0 4.5 1.5 4.5 3.5C4.5 4.5 5 5.5 6 6L6 8H10V6C11 5.5 11.5 4.5 11.5 3.5C11.5 1.5 10 0 8 0Z"
              fill="currentColor"
            />
          </svg>
        </div>
        
        {/* String/Cord container */}
        <motion.div
          style={{
            y: springY,
            rotate: rotate,
          }}
          className="absolute top-2 left-1/2 transform -translate-x-1/2 origin-top flex flex-col items-center"
        >
          {/* Cord line with subtle texture */}
          <motion.div
            className="relative"
            style={{
              height: cordLength,
            }}
          >
            <div className="absolute left-1/2 transform -translate-x-1/2 w-1 bg-gradient-to-b from-brown-300 via-brown-400 to-brown-500 dark:from-beige-600 dark:via-beige-500 dark:to-beige-400 rounded-full"
              style={{ height: '100%' }}
            />
            {/* Subtle cord texture */}
            <div className="absolute left-1/2 transform -translate-x-1/2 w-0.5 bg-brown-200 dark:bg-beige-700 opacity-50"
              style={{ height: '100%' }}
            />
          </motion.div>
          
          {/* Lamp */}
          <motion.div
            drag="y"
            dragConstraints={{ top: 0, bottom: MAX_PULL }}
            dragElastic={0.3}
            onDragStart={() => setIsDragging(true)}
            onDragEnd={handleDragEnd}
            whileTap={{ scale: 0.95 }}
            style={{
              y: springY,
              cursor: isDragging ? 'grabbing' : 'grab',
            }}
            className="relative mt-0 touch-none"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Lamp body container */}
            <div className="relative w-10 h-12 flex items-center justify-center">
              {/* Glow effect when light mode is ON */}
              <AnimatePresence>
                {!darkMode && (
                  <motion.div
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ 
                      opacity: [0.4, 0.6, 0.4],
                      scale: [0.9, 1.1, 0.9],
                    }}
                    exit={{ opacity: 0, scale: 0.8 }}
                    transition={{ 
                      duration: 2,
                      repeat: Infinity,
                      ease: 'easeInOut'
                    }}
                    className="absolute inset-0 rounded-full"
                    style={{
                      background: 'radial-gradient(circle, rgba(154, 135, 116, 0.4) 0%, rgba(154, 135, 116, 0.1) 50%, transparent 80%)',
                      filter: 'blur(10px)',
                    }}
                  />
                )}
              </AnimatePresence>
              
              {/* Lamp design - realistic hanging lamp */}
              <motion.svg
                width="40"
                height="48"
                viewBox="0 0 40 48"
                fill="none"
                className="relative z-10 text-brown-600 dark:text-beige-400 transition-colors duration-300"
                animate={{
                  opacity: darkMode ? 0.75 : 1,
                }}
                transition={{ duration: 0.3 }}
              >
                {/* Lamp shade - elegant bell shape */}
                <defs>
                  <linearGradient id="lampShade" x1="20" y1="0" x2="20" y2="32">
                    <stop offset="0%" stopColor="currentColor" stopOpacity={darkMode ? "0.2" : "0.3"} />
                    <stop offset="100%" stopColor="currentColor" stopOpacity={darkMode ? "0.1" : "0.15"} />
                  </linearGradient>
                </defs>
                
                {/* Lamp shade body */}
                <ellipse
                  cx="20"
                  cy="28"
                  rx="14"
                  ry="8"
                  fill="url(#lampShade)"
                />
                <path
                  d="M6 28 Q20 0 34 28"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  fill="none"
                />
                
                {/* Top ring/attachment */}
                <circle
                  cx="20"
                  cy="4"
                  r="3"
                  fill="currentColor"
                  fillOpacity={darkMode ? "0.3" : "0.4"}
                />
                <circle
                  cx="20"
                  cy="4"
                  r="3"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  fill="none"
                />
                
                {/* Light bulb (visible when ON) */}
                <AnimatePresence>
                  {!darkMode && (
                    <motion.g
                      initial={{ opacity: 0, scale: 0 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0, scale: 0 }}
                      transition={{ duration: 0.3, ease: 'easeOut' }}
                    >
                      {/* Bulb glow */}
                      <circle
                        cx="20"
                        cy="20"
                        r="5"
                        fill="currentColor"
                        fillOpacity="0.3"
                      />
                      {/* Bulb body */}
                      <circle
                        cx="20"
                        cy="20"
                        r="3.5"
                        fill="currentColor"
                        fillOpacity="0.8"
                      />
                      {/* Bulb highlight */}
                      <ellipse
                        cx="18.5"
                        cy="18.5"
                        rx="1"
                        ry="1.5"
                        fill="white"
                        fillOpacity="0.6"
                      />
                    </motion.g>
                  )}
                </AnimatePresence>
                
                {/* Shade bottom rim */}
                <ellipse
                  cx="20"
                  cy="28"
                  rx="14"
                  ry="8"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  fill="none"
                />
              </motion.svg>
            </div>
          </motion.div>
        </motion.div>
      </div>
      
      {/* Dimming overlay animation when toggling to dark */}
      <AnimatePresence>
        {isToggling && darkMode && wasLightMode && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 0.4 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.8, ease: 'easeInOut' }}
            className="fixed inset-0 pointer-events-none z-[60] bg-black"
          />
        )}
      </AnimatePresence>
    </>
  );
};

export default LampToggle;

