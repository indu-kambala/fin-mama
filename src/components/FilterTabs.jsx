import { motion } from 'framer-motion';

const FilterTabs = ({ tabs, activeTab, onTabChange }) => {
  return (
    <div className="bg-beige-50 dark:bg-brown-900 border-b border-brown-200 dark:border-brown-700 sticky top-20 z-40">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-center gap-3 md:gap-6 overflow-x-auto py-6 scrollbar-hide">
          {tabs.map((tab) => {
            const isActive = activeTab === tab.id;
            return (
              <motion.button
                key={tab.id}
                onClick={() => onTabChange(tab.id)}
                whileHover={{ scale: 1.05, y: -2 }}
                whileTap={{ scale: 0.95 }}
                className={`relative group flex flex-col items-center justify-center w-20 h-20 md:w-24 md:h-24 rounded-full overflow-hidden transition-all duration-300 filter-tab-glow ${
                  isActive
                    ? 'ring-4 ring-brown-400 dark:ring-beige-500 ring-offset-2 ring-offset-beige-50 dark:ring-offset-brown-900 shadow-xl scale-105'
                    : 'hover:ring-2 hover:ring-brown-300 dark:hover:ring-beige-600'
                }`}
              >
                {/* Background Image */}
                <div className="absolute inset-0">
                  <img
                    src={tab.image}
                    alt={tab.label}
                    className={`w-full h-full object-cover transition-all duration-500 ${
                      isActive ? 'scale-110 brightness-100' : 'scale-100 brightness-75 group-hover:brightness-90 group-hover:scale-105'
                    }`}
                  />
                  {/* Overlay */}
                  <div
                    className={`absolute inset-0 transition-all duration-300 ${
                      isActive
                        ? 'bg-brown-600/40 dark:bg-beige-400/40'
                        : 'bg-black/30 dark:bg-black/40 group-hover:bg-black/20 dark:group-hover:bg-black/30'
                    }`}
                  />
                </div>

                {/* Active Indicator Ring */}
                {isActive && (
                  <motion.div
                    layoutId="activeTabRing"
                    className="absolute inset-0 rounded-full border-2 border-beige-50 dark:border-brown-900"
                    initial={false}
                    transition={{ type: 'spring', stiffness: 500, damping: 30 }}
                  />
                )}

                {/* Content */}
                <div className="relative z-10 flex flex-col items-center justify-center text-center px-2">
                  <span
                    className={`font-semibold text-xs md:text-sm transition-all duration-300 ${
                      isActive
                        ? 'text-beige-50 dark:text-brown-900 drop-shadow-lg'
                        : 'text-beige-100 dark:text-beige-200 group-hover:text-beige-50 dark:group-hover:text-beige-50'
                    }`}
                  >
                    {tab.label}
                  </span>
                </div>

                {/* Shine Effect on Hover */}
                <motion.div
                  className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                  initial={false}
                >
                  <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent transform -skew-x-12 translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-1000" />
                </motion.div>
              </motion.button>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default FilterTabs;

