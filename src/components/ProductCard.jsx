import { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useApp } from '../context/AppContext';
import QuickAddModal from './QuickAddModal';
import { formatPriceWithCommas, usdToInr } from '../utils/currency';

const ProductCard = ({ product, index = 0 }) => {
  const [isHovered, setIsHovered] = useState(false);
  const [showQuickAdd, setShowQuickAdd] = useState(false);
  const { addToWishlist, isInWishlist } = useApp();
  const inWishlist = isInWishlist(product.id);

  const handleWishlistClick = (e) => {
    e.preventDefault();
    e.stopPropagation();
    addToWishlist(product);
  };

  const discount = product.originalPrice
    ? Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)
    : 0;

  return (
    <>
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: index * 0.1 }}
        onHoverStart={() => setIsHovered(true)}
        onHoverEnd={() => setIsHovered(false)}
        className="group relative"
      >
        <Link to={`/product/${product.id}`}>
          <div className="relative overflow-hidden rounded-lg bg-beige-100 dark:bg-brown-800 aspect-[3/4]">
            {/* Images */}
            <div className="relative w-full h-full">
              <motion.img
                src={product.images[0]}
                alt={product.name}
                className="w-full h-full object-cover"
                animate={{
                  scale: isHovered ? 1.05 : 1,
                  opacity: isHovered && product.images[1] ? 0 : 1,
                }}
                transition={{ duration: 0.3 }}
              />
              {product.images[1] && (
                <motion.img
                  src={product.images[1]}
                  alt={product.name}
                  className="absolute inset-0 w-full h-full object-cover"
                  animate={{
                    scale: isHovered ? 1.05 : 1,
                    opacity: isHovered ? 1 : 0,
                  }}
                  transition={{ duration: 0.3 }}
                />
              )}
            </div>

            {/* Discount Badge */}
            {discount > 0 && (
              <div className="absolute top-4 left-4 bg-brown-600 dark:bg-beige-400 text-beige-50 dark:text-brown-900 px-2 py-1 rounded-full text-xs font-semibold">
                -{discount}%
              </div>
            )}

            {/* Wishlist Button */}
            <button
              onClick={handleWishlistClick}
              className={`absolute top-4 right-4 p-2 rounded-full backdrop-blur-sm transition-all ${
                inWishlist
                  ? 'bg-brown-600 dark:bg-beige-400 text-beige-50 dark:text-brown-900'
                  : 'bg-white/80 dark:bg-brown-800/80 text-brown-600 dark:text-beige-300 hover:bg-brown-600 dark:hover:bg-beige-400 hover:text-beige-50 dark:hover:text-brown-900'
              }`}
            >
              <motion.svg
                className="w-5 h-5"
                fill={inWishlist ? 'currentColor' : 'none'}
                stroke="currentColor"
                viewBox="0 0 24 24"
                animate={{ scale: inWishlist ? [1, 1.2, 1] : 1 }}
                transition={{ duration: 0.3 }}
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z"
                />
              </motion.svg>
            </button>

            {/* Quick Add Button */}
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{
                opacity: isHovered ? 1 : 0,
                y: isHovered ? 0 : 10,
              }}
              className="absolute bottom-4 left-0 right-0 px-4"
            >
              <button
                onClick={(e) => {
                  e.preventDefault();
                  e.stopPropagation();
                  setShowQuickAdd(true);
                }}
                className="w-full bg-brown-600 dark:bg-beige-400 text-beige-50 dark:text-brown-900 py-3 rounded-lg font-semibold hover:bg-brown-700 dark:hover:bg-beige-300 transition-colors"
              >
                Quick Add
              </button>
            </motion.div>
          </div>

          {/* Product Info */}
          <div className="mt-4">
            <h3 className="font-serif text-lg font-semibold text-brown-900 dark:text-beige-50 mb-1">
              {product.name}
            </h3>
            <div className="flex items-center space-x-2">
              <span className="text-brown-800 dark:text-beige-200 font-semibold">
                {formatPriceWithCommas(usdToInr(product.price))}
              </span>
              {product.originalPrice && (
                <span className="text-brown-400 dark:text-beige-500 line-through text-sm">
                  {formatPriceWithCommas(usdToInr(product.originalPrice))}
                </span>
              )}
            </div>
          </div>
        </Link>
      </motion.div>

      {/* Quick Add Modal */}
      {showQuickAdd && (
        <QuickAddModal
          product={product}
          onClose={() => setShowQuickAdd(false)}
        />
      )}
    </>
  );
};

export default ProductCard;

