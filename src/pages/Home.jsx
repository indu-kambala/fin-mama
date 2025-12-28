import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import ProductCard from '../components/ProductCard';
import SkeletonLoader from '../components/SkeletonLoader';
import { products, categories, featuredCategories } from '../data/products';

// Hero images - pregnant moms (using Unsplash with appropriate search terms)
const heroImages = [
  'https://images.unsplash.com/photo-1555252333-9f8e92e65df9?w=1920&h=1080&fit=crop&q=80',
  'https://images.unsplash.com/photo-1516589178581-6cd7833ae3b2?w=1920&h=1080&fit=crop&q=80',
  'https://images.unsplash.com/photo-1551836022-d5d88e9218df?w=1920&h=1080&fit=crop&q=80',
  'https://images.unsplash.com/photo-1511895426328-dc8714191300?w=1920&h=1080&fit=crop&q=80',
];

const Home = () => {
  const [selectedCategory, setSelectedCategory] = useState(null);
  const [selectedFeatured, setSelectedFeatured] = useState('best-sellers');
  const [isLoading] = useState(false);
  const [currentImageIndex, setCurrentImageIndex] = useState(0);

  // Rotate hero images every 30 seconds
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentImageIndex((prev) => (prev + 1) % heroImages.length);
    }, 30000); // 30 seconds

    return () => clearInterval(interval);
  }, []);

  const getFilteredProducts = () => {
    let filtered = products;

    // Filter by category
    if (selectedCategory) {
      filtered = filtered.filter((p) => p.category === selectedCategory);
    }

    // Filter by featured category
    if (selectedFeatured === 'best-sellers') {
      filtered = filtered.filter((p) => p.bestSeller);
    } else if (selectedFeatured === 'new-arrivals') {
      filtered = filtered.filter((p) => p.newArrival);
    } else if (selectedFeatured === 'trending') {
      filtered = filtered.filter((p) => p.trending);
    } else if (selectedFeatured === 'mama-essentials') {
      filtered = filtered.filter((p) => p.mamaEssentials || p.category === 'essentials');
    } else if (selectedFeatured === 'baby-play') {
      filtered = filtered.filter((p) => p.babyPlay || (p.category === 'baby' && p.name.toLowerCase().includes('play')));
    } else if (selectedFeatured === 'mama-spl') {
      filtered = filtered.filter((p) => p.mamaSpl);
    } else if (selectedFeatured === 'non-maternity') {
      filtered = filtered.filter((p) => p.nonMaternity);
    }

    return filtered;
  };

  const filteredProducts = getFilteredProducts();

  return (
    <div className="min-h-screen">
      {/* Hero Section with Rotating Images */}
      <section className="relative h-[60vh] md:h-[80vh] flex items-center justify-center overflow-hidden">
        {/* Background Images Carousel */}
        <div className="absolute inset-0">
          <AnimatePresence mode="wait">
            <motion.div
              key={currentImageIndex}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 1.5, ease: 'easeInOut' }}
              className="absolute inset-0"
            >
              <img
                src={heroImages[currentImageIndex]}
                alt="Pregnant mom"
                className="w-full h-full object-cover"
              />
              {/* Overlay for better text readability */}
              <div className="absolute inset-0 bg-gradient-to-br from-black/40 via-black/30 to-black/50 dark:from-black/60 dark:via-black/50 dark:to-black/70"></div>
              <div className="absolute inset-0 bg-gradient-to-br from-beige-200/20 via-beige-100/10 to-brown-100/20 dark:from-brown-900/30 dark:via-brown-800/20 dark:to-brown-900/40"></div>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Content */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="relative z-10 text-center px-4"
        >
          <h1 className="font-serif text-5xl md:text-7xl font-bold text-beige-50 dark:text-beige-100 mb-4 drop-shadow-lg">
            Welcome to Mama
          </h1>
          <p className="text-xl md:text-2xl text-beige-100 dark:text-beige-200 mb-8 max-w-2xl mx-auto drop-shadow-md">
            Premium maternity and baby clothing designed with love and care
          </p>
          <Link
            to="/products"
            className="inline-block bg-brown-600 dark:bg-beige-400 text-beige-50 dark:text-brown-900 px-8 py-4 rounded-lg font-semibold text-lg hover:bg-brown-700 dark:hover:bg-beige-300 transition-colors shadow-lg"
          >
            Shop Now
          </Link>
        </motion.div>

        {/* Image Indicators */}
        <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 z-10 flex space-x-2">
          {heroImages.map((_, index) => (
            <button
              key={index}
              onClick={() => setCurrentImageIndex(index)}
              className={`h-2 rounded-full transition-all ${
                index === currentImageIndex
                  ? 'w-8 bg-beige-50 dark:bg-beige-200'
                  : 'w-2 bg-beige-200/50 dark:bg-beige-400/50 hover:bg-beige-100 dark:hover:bg-beige-300'
              }`}
              aria-label={`Go to slide ${index + 1}`}
            />
          ))}
        </div>
      </section>

      {/* Mom Vogue Section */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-beige-50 via-beige-100 to-brown-50 dark:from-brown-950 dark:via-brown-900 dark:to-brown-950">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="font-serif text-4xl md:text-5xl font-bold text-brown-900 dark:text-beige-50 mb-3">
              Mom Vogue
            </h2>
            <p className="text-brown-600 dark:text-beige-400 text-lg">
              Discover elegant styles for every moment of motherhood
            </p>
          </div>
          
          {/* Option Cards */}
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-4 gap-4 md:gap-6">
            {[
              { 
                name: 'Maternity Dresses', 
                image: 'https://images.unsplash.com/photo-1594633312681-425c7b97ccd1?w=600&h=600&fit=crop&q=80'
              },
              { 
                name: 'Kurtas', 
                image: 'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?w=600&h=600&fit=crop&q=80'
              },
              { 
                name: 'Tops', 
                image: 'https://images.unsplash.com/photo-1552902865-b72c031ac5ea?w=600&h=600&fit=crop&q=80'
              },
              { 
                name: 'Festive Wears', 
                image: 'https://images.unsplash.com/photo-1542272604-787c3835535d?w=600&h=600&fit=crop&q=80'
              },
              { 
                name: 'Night Comforts', 
                image: 'https://images.unsplash.com/photo-1594633313593-bab3825d0caf?w=600&h=600&fit=crop&q=80'
              },
              { 
                name: 'Lingerie', 
                image: 'https://images.unsplash.com/photo-1594633312681-425c7b97ccd1?w=600&h=600&fit=crop&q=80'
              },
              { 
                name: 'Accessories', 
                image: 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=600&h=600&fit=crop&q=80'
              },
              { 
                name: 'Other', 
                image: 'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?w=600&h=600&fit=crop&q=80'
              },
            ].map((option, index) => (
              <motion.div
                key={option.name}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                whileHover={{ scale: 1.05, y: -5 }}
                whileTap={{ scale: 0.95 }}
              >
                <Link
                  to={`/products?category=maternity&type=${option.name.toLowerCase().replace(/\s+/g, '-')}`}
                  className="block group"
                >
                  <div className="relative overflow-hidden rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 aspect-square group">
                    {/* Image */}
                    <img 
                      src={option.image} 
                      alt={option.name}
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                    />
                    {/* Dark Overlay for Text Readability */}
                    <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent"></div>
                    {/* Text Label */}
                    <div className="absolute bottom-0 left-0 right-0 p-4 md:p-6">
                      <h3 className="font-serif text-base md:text-lg font-semibold text-white drop-shadow-lg">
                        {option.name}
                      </h3>
                    </div>
                  </div>
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Kids Boom Section */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-brown-50 via-beige-50 to-beige-100 dark:from-brown-900 dark:via-brown-950 dark:to-brown-900">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="font-serif text-4xl md:text-5xl font-bold text-brown-900 dark:text-beige-50 mb-3">
              Kids Boom
            </h2>
            <p className="text-brown-600 dark:text-beige-400 text-lg">
              Adorable outfits for your little ones
            </p>
          </div>
          
          {/* Option Cards */}
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-4 gap-4 md:gap-6">
            {[
              { 
                name: 'Everyday Wear', 
                image: 'https://images.unsplash.com/photo-1503454537195-1dcabb73ffb9?w=600&h=600&fit=crop&q=80'
              },
              { 
                name: 'Frocks', 
                image: 'https://images.unsplash.com/photo-1515488042361-ee00e0ddd4e4?w=600&h=600&fit=crop&q=80'
              },
              { 
                name: 'Festive Wear', 
                image: 'https://images.unsplash.com/photo-1516627145497-ae6968895b74?w=600&h=600&fit=crop&q=80'
              },
              { 
                name: 'Outerwear', 
                image: 'https://images.unsplash.com/photo-1522771739844-6a9f6d5f14af?w=600&h=600&fit=crop&q=80'
              },
              { 
                name: 'Sleepwear', 
                image: 'https://images.unsplash.com/photo-1515488042361-ee00e0ddd4e4?w=600&h=600&fit=crop&q=80'
              },
              { 
                name: 'Onesies', 
                image: 'https://images.unsplash.com/photo-1503454537195-1dcabb73ffb9?w=600&h=600&fit=crop&q=80'
              },
              { 
                name: 'Mittens', 
                image: 'https://images.unsplash.com/photo-1503454537195-1dcabb73ffb9?w=600&h=600&fit=crop&q=80'
              },
              { 
                name: 'Undergarments', 
                image: 'https://images.unsplash.com/photo-1522771739844-6a9f6d5f14af?w=600&h=600&fit=crop&q=80'
              },
            ].map((option, index) => (
              <motion.div
                key={option.name}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                whileHover={{ scale: 1.05, y: -5 }}
                whileTap={{ scale: 0.95 }}
              >
                <Link
                  to={`/products?category=baby&type=${option.name.toLowerCase().replace(/\s+/g, '-')}`}
                  className="block group"
                >
                  <div className="relative overflow-hidden rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 aspect-square group">
                    {/* Image */}
                    <img 
                      src={option.image} 
                      alt={option.name}
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                    />
                    {/* Dark Overlay for Text Readability */}
                    <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent"></div>
                    {/* Text Label */}
                    <div className="absolute bottom-0 left-0 right-0 p-4 md:p-6">
                      <h3 className="font-serif text-base md:text-lg font-semibold text-white drop-shadow-lg">
                        {option.name}
                      </h3>
                    </div>
                  </div>
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Category Navigation Cards */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 bg-beige-50 dark:bg-brown-950">
        <div className="max-w-7xl mx-auto">
          <h2 className="font-serif text-3xl md:text-4xl font-bold text-center text-brown-900 dark:text-beige-50 mb-12">
            Shop by Category
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8">
            {categories.map((category) => (
              <motion.div
                key={category.id}
                whileHover={{ scale: 1.02, y: -5 }}
                whileTap={{ scale: 0.98 }}
              >
                <Link
                  to={`/products?category=${category.id}`}
                  onClick={() => setSelectedCategory(category.id)}
                  className="block relative overflow-hidden rounded-2xl bg-gradient-to-br from-beige-200 to-brown-200 dark:from-brown-800 dark:to-brown-700 p-8 md:p-12 text-center group"
                >
                  <div className="text-6xl mb-4">{category.icon}</div>
                  <h3 className="font-serif text-2xl md:text-3xl font-bold text-brown-900 dark:text-beige-50 mb-2">
                    {category.name}
                  </h3>
                  <p className="text-brown-700 dark:text-beige-200">
                    Explore our collection
                  </p>
                  <motion.div
                    className="absolute inset-0 bg-brown-600/10 dark:bg-beige-400/10 opacity-0 group-hover:opacity-100 transition-opacity"
                    initial={false}
                  />
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Category Selector */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 bg-beige-100 dark:bg-brown-900">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-wrap justify-center gap-3 md:gap-4 mb-12">
            {featuredCategories.map((category) => (
              <button
                key={category.id}
                onClick={() => setSelectedFeatured(category.id)}
                className={`px-4 md:px-6 py-2 md:py-3 rounded-full font-semibold text-sm md:text-base transition-all ${
                  selectedFeatured === category.id
                    ? 'bg-brown-600 dark:bg-beige-400 text-beige-50 dark:text-brown-900 shadow-md scale-105'
                    : 'bg-beige-200 dark:bg-brown-800 text-brown-700 dark:text-beige-300 hover:bg-brown-300 dark:hover:bg-brown-700'
                }`}
              >
                {category.name}
              </button>
            ))}
          </div>

          {/* Product Grid */}
          <div>
            {isLoading ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 md:gap-8">
                {[...Array(8)].map((_, i) => (
                  <SkeletonLoader key={i} />
                ))}
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 md:gap-8">
                {filteredProducts.map((product, index) => (
                  <ProductCard key={product.id} product={product} index={index} />
                ))}
              </div>
            )}

            {filteredProducts.length === 0 && (
              <div className="text-center py-12">
                <p className="text-brown-600 dark:text-beige-400 text-lg">
                  No products found in this category.
                </p>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <h2 className="font-serif text-3xl md:text-4xl font-bold text-center text-brown-900 dark:text-beige-50 mb-12">
            What Our Customers Say
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                name: 'Sarah Johnson',
                text: 'The most comfortable maternity clothes I\'ve ever worn. Beautiful quality and perfect fit!',
                rating: 5,
              },
              {
                name: 'Emily Chen',
                text: 'My baby loves these organic onesies. So soft and gentle on sensitive skin. Highly recommend!',
                rating: 5,
              },
              {
                name: 'Maria Rodriguez',
                text: 'Elegant designs that make me feel beautiful during my pregnancy. The customer service is exceptional.',
                rating: 5,
              },
            ].map((testimonial, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="bg-beige-100 dark:bg-brown-800 p-6 rounded-2xl"
              >
                <div className="flex mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <svg
                      key={i}
                      className="w-5 h-5 text-brown-500 dark:text-beige-400"
                      fill="currentColor"
                      viewBox="0 0 20 20"
                    >
                      <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                    </svg>
                  ))}
                </div>
                <p className="text-brown-700 dark:text-beige-300 mb-4 italic">
                  "{testimonial.text}"
                </p>
                <p className="font-semibold text-brown-900 dark:text-beige-50">
                  - {testimonial.name}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;

