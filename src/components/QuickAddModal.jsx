import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useApp } from '../context/AppContext';
import { formatPriceWithCommas, usdToInr } from '../utils/currency';

const QuickAddModal = ({ product, onClose }) => {
  const [selectedSize, setSelectedSize] = useState(product.sizes[0]);
  const [quantity, setQuantity] = useState(1);
  const { addToCart } = useApp();

  const handleAddToCart = () => {
    addToCart(product, selectedSize, quantity);
    onClose();
    // You could add a toast notification here
  };

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
        {/* Backdrop */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="absolute inset-0 bg-black/50 backdrop-blur-sm"
        />

        {/* Modal */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.9, y: 20 }}
          className="relative bg-beige-50 dark:bg-brown-900 rounded-2xl shadow-2xl max-w-md w-full max-h-[90vh] overflow-y-auto"
        >
          {/* Close Button */}
          <button
            onClick={onClose}
            className="absolute top-4 right-4 p-2 text-brown-600 dark:text-beige-300 hover:text-brown-800 dark:hover:text-beige-100"
          >
            <svg
              className="w-6 h-6"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M6 18L18 6M6 6l12 12"
              />
            </svg>
          </button>

          <div className="p-6">
            {/* Product Image */}
            <div className="mb-6">
              <img
                src={product.images[0]}
                alt={product.name}
                className="w-full h-64 object-cover rounded-lg"
              />
            </div>

            {/* Product Info */}
            <h2 className="font-serif text-2xl font-bold text-brown-900 dark:text-beige-50 mb-2">
              {product.name}
            </h2>
            <div className="flex items-center space-x-2 mb-6">
              <span className="text-xl font-semibold text-brown-800 dark:text-beige-200">
                {formatPriceWithCommas(usdToInr(product.price))}
              </span>
              {product.originalPrice && (
                <span className="text-brown-400 dark:text-beige-500 line-through">
                  {formatPriceWithCommas(usdToInr(product.originalPrice))}
                </span>
              )}
            </div>

            {/* Size Selector */}
            <div className="mb-6">
              <label className="block text-sm font-semibold text-brown-700 dark:text-beige-300 mb-3">
                Select Size
              </label>
              <div className="grid grid-cols-4 gap-2">
                {product.sizes.map((size) => (
                  <button
                    key={size}
                    onClick={() => setSelectedSize(size)}
                    className={`py-2 px-4 rounded-lg border-2 transition-all ${
                      selectedSize === size
                        ? 'border-brown-600 dark:border-beige-400 bg-brown-600 dark:bg-beige-400 text-beige-50 dark:text-brown-900 font-semibold'
                        : 'border-brown-200 dark:border-brown-700 text-brown-700 dark:text-beige-300 hover:border-brown-400 dark:hover:border-beige-500'
                    }`}
                  >
                    {size}
                  </button>
                ))}
              </div>
            </div>

            {/* Quantity Selector */}
            <div className="mb-6">
              <label className="block text-sm font-semibold text-brown-700 dark:text-beige-300 mb-3">
                Quantity
              </label>
              <div className="flex items-center space-x-4">
                <button
                  onClick={() => setQuantity(Math.max(1, quantity - 1))}
                  className="p-2 rounded-lg border border-brown-200 dark:border-brown-700 hover:bg-brown-100 dark:hover:bg-brown-800"
                >
                  <svg
                    className="w-5 h-5"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M20 12H4"
                    />
                  </svg>
                </button>
                <span className="text-lg font-semibold text-brown-900 dark:text-beige-50 w-12 text-center">
                  {quantity}
                </span>
                <button
                  onClick={() => setQuantity(quantity + 1)}
                  className="p-2 rounded-lg border border-brown-200 dark:border-brown-700 hover:bg-brown-100 dark:hover:bg-brown-800"
                >
                  <svg
                    className="w-5 h-5"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M12 4v16m8-8H4"
                    />
                  </svg>
                </button>
              </div>
            </div>

            {/* Add to Cart Button */}
            <button
              onClick={handleAddToCart}
              className="w-full bg-brown-600 dark:bg-beige-400 text-beige-50 dark:text-brown-900 py-4 rounded-lg font-semibold text-lg hover:bg-brown-700 dark:hover:bg-beige-300 transition-colors"
            >
              Add to Cart - {formatPriceWithCommas(usdToInr(product.price * quantity))}
            </button>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};

export default QuickAddModal;

