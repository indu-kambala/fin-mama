import { motion } from 'framer-motion';

const SizeSelector = ({ sizes, selectedSizes, onSizeToggle, isKidsCategory = false }) => {
  // Standard sizes for maternity
  const standardSizes = ['S', 'M', 'L', 'XL', 'XXL', '3XL', '4XL', '5XL', 'CS'];
  // Age-based sizes for kids/baby (as requested by user)
  const kidsSizes = ['0-3M', '6M', '1Y', '2Y', '3Y', '5Y'];
  
  const allSizes = isKidsCategory ? kidsSizes : standardSizes;
  
  // Helper function to normalize size for matching (handles variations like 3-6M, 6-12M, etc.)
  const normalizeSize = (size) => {
    if (!isKidsCategory) return size;
    // Map product sizes to display sizes
    if (size === '0-3M') return '0-3M';
    if (size === '3-6M' || size === '6-12M') return '6M';
    if (size === '12-18M' || size === '18-24M') return '1Y';
    if (size === '2Y' || size === '24M') return '2Y';
    if (size === '3Y' || size === '36M') return '3Y';
    if (size === '5Y' || size === '60M') return '5Y';
    return size;
  };

  return (
    <div className="bg-beige-50 dark:bg-brown-900 border-b border-brown-200 dark:border-brown-700 py-6">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col items-center gap-4">
          <span className="text-sm md:text-base font-semibold text-brown-700 dark:text-beige-300">
            Size:
          </span>
          <div className="flex items-center justify-center gap-2 md:gap-3 flex-wrap">
            {allSizes.map((size) => {
              const isSelected = selectedSizes.includes(size);
              // For kids category, check if any product size maps to this display size
              const isAvailable = isKidsCategory
                ? sizes.some((productSize) => normalizeSize(productSize) === size)
                : sizes.includes(size);
              
              return (
                <motion.button
                  key={size}
                  onClick={() => isAvailable && onSizeToggle(size)}
                  disabled={!isAvailable}
                  whileHover={
                    isAvailable
                      ? {
                          scale: 1.15,
                          y: -4,
                          rotate: [0, -5, 5, -5, 0],
                        }
                      : {}
                  }
                  whileTap={isAvailable ? { scale: 0.9 } : {}}
                  className={`relative group rounded-full font-bold transition-all duration-300 overflow-hidden size-button-glow ${
                    isKidsCategory
                      ? size.length <= 2
                        ? 'w-12 h-12 md:w-14 md:h-14 text-sm md:text-base'
                        : 'w-16 h-12 md:w-20 md:h-14 text-xs md:text-sm px-2'
                      : 'w-12 h-12 md:w-14 md:h-14 text-sm md:text-base'
                  } ${
                    isSelected
                      ? 'bg-gradient-to-br from-brown-600 to-brown-700 dark:from-beige-400 dark:to-beige-500 text-beige-50 dark:text-brown-900 shadow-lg ring-4 ring-brown-400/50 dark:ring-beige-400/50 ring-offset-2 ring-offset-beige-50 dark:ring-offset-brown-900 size-button-selected'
                      : isAvailable
                      ? 'bg-gradient-to-br from-beige-200 to-beige-300 dark:from-brown-700 dark:to-brown-800 text-brown-800 dark:text-beige-200 hover:from-brown-400 hover:to-brown-500 dark:hover:from-beige-500 dark:hover:to-beige-600 hover:text-beige-50 dark:hover:text-brown-900 shadow-md hover:shadow-xl'
                      : 'bg-beige-100 dark:bg-brown-900 text-brown-400 dark:text-beige-600 opacity-50 cursor-not-allowed'
                  }`}
                >
                  {/* Animated Background Gradient */}
                  {isAvailable && !isSelected && (
                    <motion.div
                      className="absolute inset-0 bg-gradient-to-br from-brown-500/0 via-brown-500/0 to-brown-500/0 group-hover:from-brown-500/20 group-hover:via-brown-500/30 group-hover:to-brown-500/20 dark:group-hover:from-beige-500/20 dark:group-hover:via-beige-500/30 dark:group-hover:to-beige-500/20"
                      transition={{ duration: 0.3 }}
                    />
                  )}

                  {/* Shine Effect */}
                  {isAvailable && (
                    <motion.div
                      className="absolute inset-0 opacity-0 group-hover:opacity-100"
                      initial={false}
                    >
                      <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/30 to-transparent transform -skew-x-12 translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-700" />
                    </motion.div>
                  )}

                  {/* Ripple Effect on Click */}
                  {isSelected && (
                    <motion.div
                      className="absolute inset-0 rounded-full border-2 border-beige-50/50 dark:border-brown-900/50"
                      animate={{
                        scale: [1, 1.2, 1],
                        opacity: [0.5, 0, 0.5],
                      }}
                      transition={{
                        duration: 2,
                        repeat: Infinity,
                        ease: 'easeInOut',
                      }}
                    />
                  )}

                  {/* Text */}
                  <span className="relative z-10 flex items-center justify-center w-full h-full">
                    {size}
                  </span>

                  {/* Checkmark for Selected */}
                  {isSelected && (
                    <motion.div
                      initial={{ scale: 0, rotate: -180 }}
                      animate={{ scale: 1, rotate: 0 }}
                      transition={{ type: 'spring', stiffness: 500, damping: 25 }}
                      className="absolute -top-1 -right-1 w-5 h-5 bg-beige-50 dark:bg-brown-900 rounded-full flex items-center justify-center shadow-lg"
                    >
                      <svg
                        className="w-3 h-3 text-brown-600 dark:text-beige-400"
                        fill="currentColor"
                        viewBox="0 0 20 20"
                      >
                        <path
                          fillRule="evenodd"
                          d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                          clipRule="evenodd"
                        />
                      </svg>
                    </motion.div>
                  )}
                </motion.button>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
};

export default SizeSelector;

