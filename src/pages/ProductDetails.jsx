import { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { useApp } from '../context/AppContext';
import { products } from '../data/products';
import { formatPriceWithCommas, usdToInr } from '../utils/currency';
import ProductSpecifications from '../components/ProductSpecifications';
import ReviewsSection from '../components/ReviewsSection';
import AIChatWidget from '../components/AIChatWidget';
import FrequentlyBought from '../components/FrequentlyBought';

const ProductDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { addToCart, addToWishlist, isInWishlist } = useApp();
  const product = products.find((p) => p.id === parseInt(id));

  const [selectedSize, setSelectedSize] = useState(product?.sizes[0] || '');
  const [selectedImage, setSelectedImage] = useState(0);
  const [quantity, setQuantity] = useState(1);

  if (!product) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-2xl font-bold text-brown-900 dark:text-beige-50 mb-4">
            Product not found
          </h2>
          <button
            onClick={() => navigate('/')}
            className="text-brown-600 dark:text-beige-400 hover:underline"
          >
            Return to home
          </button>
        </div>
      </div>
    );
  }

  const inWishlist = isInWishlist(product.id);
  const discount = product.originalPrice
    ? Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)
    : 0;

  const handleAddToCart = () => {
    addToCart(product, selectedSize, quantity);
    // You could add a toast notification here
  };

  return (
    <div className="min-h-screen py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        {/* Back Button */}
        <button
          onClick={() => navigate(-1)}
          className="mb-8 text-brown-600 dark:text-beige-400 hover:text-brown-800 dark:hover:text-beige-200 flex items-center space-x-2"
        >
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
          </svg>
          <span>Back</span>
        </button>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Image Gallery */}
          <div>
            <div className="relative mb-4 aspect-square overflow-hidden rounded-2xl bg-beige-100 dark:bg-brown-800">
              <AnimatePresence mode="wait">
                <motion.img
                  key={selectedImage}
                  src={product.images[selectedImage]}
                  alt={product.name}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.3 }}
                  className="w-full h-full object-cover"
                />
              </AnimatePresence>

              {/* Discount Badge */}
              {discount > 0 && (
                <div className="absolute top-4 left-4 bg-brown-600 dark:bg-beige-400 text-beige-50 dark:text-brown-900 px-3 py-1 rounded-full text-sm font-semibold">
                  -{discount}%
                </div>
              )}

              {/* Wishlist Button */}
              <button
                onClick={() => addToWishlist(product)}
                className={`absolute top-4 right-4 p-3 rounded-full backdrop-blur-sm transition-all ${
                  inWishlist
                    ? 'bg-brown-600 dark:bg-beige-400 text-beige-50 dark:text-brown-900'
                    : 'bg-white/80 dark:bg-brown-800/80 text-brown-600 dark:text-beige-300 hover:bg-brown-600 dark:hover:bg-beige-400 hover:text-beige-50 dark:hover:text-brown-900'
                }`}
              >
                <motion.svg
                  className="w-6 h-6"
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
            </div>

            {/* Thumbnail Gallery */}
            {product.images.length > 1 && (
              <div className="grid grid-cols-4 gap-4">
                {product.images.map((image, index) => (
                  <button
                    key={index}
                    onClick={() => setSelectedImage(index)}
                    className={`relative aspect-square overflow-hidden rounded-lg border-2 transition-all ${
                      selectedImage === index
                        ? 'border-brown-600 dark:border-beige-400'
                        : 'border-transparent hover:border-brown-300 dark:hover:border-brown-600'
                    }`}
                  >
                    <img
                      src={image}
                      alt={`${product.name} ${index + 1}`}
                      className="w-full h-full object-cover"
                    />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Product Info */}
          <div>
            <h1 className="font-serif text-4xl md:text-5xl font-bold text-brown-900 dark:text-beige-50 mb-4">
              {product.name}
            </h1>

            <div className="flex items-center space-x-4 mb-6">
              <span className="text-3xl font-bold text-brown-800 dark:text-beige-200">
                {formatPriceWithCommas(usdToInr(product.price))}
              </span>
              {product.originalPrice && (
                <span className="text-xl text-brown-400 dark:text-beige-500 line-through">
                  {formatPriceWithCommas(usdToInr(product.originalPrice))}
                </span>
              )}
            </div>

            <p className="text-brown-700 dark:text-beige-300 mb-8 text-lg leading-relaxed">
              {product.description}
            </p>

            {/* Size Selector */}
            <div className="mb-8">
              <label className="block text-sm font-semibold text-brown-700 dark:text-beige-300 mb-4">
                Select Size
              </label>
              <div className="grid grid-cols-4 gap-3">
                {product.sizes.map((size) => (
                  <button
                    key={size}
                    onClick={() => setSelectedSize(size)}
                    className={`py-3 px-4 rounded-lg border-2 transition-all font-semibold ${
                      selectedSize === size
                        ? 'border-brown-600 dark:border-beige-400 bg-brown-600 dark:bg-beige-400 text-beige-50 dark:text-brown-900'
                        : 'border-brown-200 dark:border-brown-700 text-brown-700 dark:text-beige-300 hover:border-brown-400 dark:hover:border-beige-500'
                    }`}
                  >
                    {size}
                  </button>
                ))}
              </div>
            </div>

            {/* Quantity Selector */}
            <div className="mb-8">
              <label className="block text-sm font-semibold text-brown-700 dark:text-beige-300 mb-4">
                Quantity
              </label>
              <div className="flex items-center space-x-4 w-fit">
                <button
                  onClick={() => setQuantity(Math.max(1, quantity - 1))}
                  className="p-2 rounded-lg border-2 border-brown-200 dark:border-brown-700 hover:bg-brown-100 dark:hover:bg-brown-800"
                >
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20 12H4" />
                  </svg>
                </button>
                <span className="text-xl font-semibold text-brown-900 dark:text-beige-50 w-16 text-center">
                  {quantity}
                </span>
                <button
                  onClick={() => setQuantity(quantity + 1)}
                  className="p-2 rounded-lg border-2 border-brown-200 dark:border-brown-700 hover:bg-brown-100 dark:hover:bg-brown-800"
                >
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
                  </svg>
                </button>
              </div>
            </div>

            {/* Add to Cart Button */}
            <button
              onClick={handleAddToCart}
              className="w-full bg-brown-600 dark:bg-beige-400 text-beige-50 dark:text-brown-900 py-4 rounded-lg font-semibold text-lg hover:bg-brown-700 dark:hover:bg-beige-300 transition-colors mb-4"
            >
              Add to Cart - {formatPriceWithCommas(usdToInr(product.price * quantity))}
            </button>

            {/* Additional Info */}
            <div className="mt-8 space-y-4 text-sm text-brown-600 dark:text-beige-400">
              <div className="flex items-center space-x-2">
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                </svg>
                <span>Free shipping on orders over ₹5,000</span>
              </div>
              <div className="flex items-center space-x-2">
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                </svg>
                <span>30-day return policy</span>
              </div>
              <div className="flex items-center space-x-2">
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                </svg>
                <span>Premium quality materials</span>
              </div>
            </div>
          </div>
        </div>

        {/* Product Specifications */}
        <div className="mt-12">
          <ProductSpecifications specifications={product.specifications} />
        </div>

        {/* Reviews Section */}
        <div className="mt-12">
          <ReviewsSection productId={product.id} />
        </div>

        {/* Frequently Bought Together */}
        <FrequentlyBought currentProductId={product.id} />
      </div>

      {/* AI Chat Widget */}
      <AIChatWidget productName={product.name} />
    </div>
  );
};

export default ProductDetails;

