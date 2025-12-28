import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import ProductCard from './ProductCard';
import { products } from '../data/products';

const FrequentlyBought = ({ currentProductId }) => {
  // Get frequently bought products (excluding current product)
  const frequentlyBought = products
    .filter((p) => p.id !== currentProductId && (p.bestSeller || p.trending))
    .slice(0, 4);

  if (frequentlyBought.length === 0) return null;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className="mt-12"
    >
      <h2 className="font-serif text-3xl md:text-4xl font-bold text-brown-900 dark:text-beige-50 mb-8">
        Frequently Bought Together
      </h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8">
        {frequentlyBought.map((product, index) => (
          <ProductCard key={product.id} product={product} index={index} />
        ))}
      </div>
    </motion.div>
  );
};

export default FrequentlyBought;



