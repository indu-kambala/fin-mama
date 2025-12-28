import { useState } from 'react';
import { motion } from 'framer-motion';
import ProductCard from './ProductCard';
import SkeletonLoader from './SkeletonLoader';

const ProductGrid = ({ products, isLoading }) => {
  if (isLoading) {
    return (
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-3 gap-6 md:gap-8">
        {[...Array(9)].map((_, i) => (
          <SkeletonLoader key={i} />
        ))}
      </div>
    );
  }

  if (products.length === 0) {
    return (
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        className="text-center py-16"
      >
        <p className="text-brown-600 dark:text-beige-400 text-lg mb-4">
          No products found matching your filters.
        </p>
        <p className="text-brown-500 dark:text-beige-500 text-sm">
          Try adjusting your filters or browse other categories.
        </p>
      </motion.div>
    );
  }

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-3 gap-6 md:gap-8">
      {products.map((product, index) => (
        <ProductCard key={product.id} product={product} index={index} />
      ))}
    </div>
  );
};

export default ProductGrid;

