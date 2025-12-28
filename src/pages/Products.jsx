import { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import ProductCard from '../components/ProductCard';
import SkeletonLoader from '../components/SkeletonLoader';
import { products } from '../data/products';

const Products = () => {
  const [searchParams] = useSearchParams();
  const category = searchParams.get('category');
  const [isLoading, setIsLoading] = useState(true);
  const [filteredProducts, setFilteredProducts] = useState(products);

  useEffect(() => {
    setIsLoading(true);
    setTimeout(() => {
      if (category) {
        setFilteredProducts(products.filter((p) => p.category === category));
      } else {
        setFilteredProducts(products);
      }
      setIsLoading(false);
    }, 500);
  }, [category]);

  return (
    <div className="min-h-screen py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <h1 className="font-serif text-4xl md:text-5xl font-bold text-brown-900 dark:text-beige-50 mb-12 text-center">
          {category ? category.charAt(0).toUpperCase() + category.slice(1) : 'All Products'}
        </h1>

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

        {!isLoading && filteredProducts.length === 0 && (
          <div className="text-center py-12">
            <p className="text-brown-600 dark:text-beige-400 text-lg">
              No products found.
            </p>
          </div>
        )}
      </div>
    </div>
  );
};

export default Products;

