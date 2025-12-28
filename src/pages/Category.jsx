import { useState, useEffect, useMemo } from 'react';
import { useParams } from 'react-router-dom';
import CategoryHeroSlider from '../components/CategoryHeroSlider';
import FilterTabs from '../components/FilterTabs';
import SizeSelector from '../components/SizeSelector';
import FilterSidebar from '../components/FilterSidebar';
import ProductGrid from '../components/ProductGrid';
import { products } from '../data/products';
import { usdToInr } from '../utils/currency';

// Category mapping - maps URL slugs to category info
const categoryMap = {
  // Maternity sub-categories
  'maternity-dresses': {
    name: 'Maternity Dresses',
    category: 'maternity',
    type: 'dresses',
    images: [
      'https://images.unsplash.com/photo-1594633312681-425c7b97ccd1?w=1920&h=1080&fit=crop&q=80',
      'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?w=1920&h=1080&fit=crop&q=80',
      'https://images.unsplash.com/photo-1555252333-9f8e92e65df9?w=1920&h=1080&fit=crop&q=80',
    ],
  },
  kurtas: {
    name: 'Kurtas',
    category: 'maternity',
    type: 'kurtas',
    images: [
      'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?w=1920&h=1080&fit=crop&q=80',
      'https://images.unsplash.com/photo-1594633312681-425c7b97ccd1?w=1920&h=1080&fit=crop&q=80',
    ],
  },
  tops: {
    name: 'Tops',
    category: 'maternity',
    type: 'tops',
    images: [
      'https://images.unsplash.com/photo-1552902865-b72c031ac5ea?w=1920&h=1080&fit=crop&q=80',
      'https://images.unsplash.com/photo-1542272604-787c3835535d?w=1920&h=1080&fit=crop&q=80',
    ],
  },
  'festive-wears': {
    name: 'Festive Wears',
    category: 'maternity',
    type: 'festive',
    images: [
      'https://images.unsplash.com/photo-1542272604-787c3835535d?w=1920&h=1080&fit=crop&q=80',
      'https://images.unsplash.com/photo-1594633312681-425c7b97ccd1?w=1920&h=1080&fit=crop&q=80',
    ],
  },
  'night-comforts': {
    name: 'Night Comforts',
    category: 'maternity',
    type: 'nightwear',
    images: [
      'https://images.unsplash.com/photo-1594633313593-bab3825d0caf?w=1920&h=1080&fit=crop&q=80',
      'https://images.unsplash.com/photo-1542272604-787c3835535d?w=1920&h=1080&fit=crop&q=80',
    ],
  },
  lingerie: {
    name: 'Lingerie',
    category: 'maternity',
    type: 'lingerie',
    images: [
      'https://images.unsplash.com/photo-1594633312681-425c7b97ccd1?w=1920&h=1080&fit=crop&q=80',
      'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?w=1920&h=1080&fit=crop&q=80',
    ],
  },
  accessories: {
    name: 'Accessories',
    category: 'maternity',
    type: 'accessories',
    images: [
      'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=1920&h=1080&fit=crop&q=80',
      'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?w=1920&h=1080&fit=crop&q=80',
    ],
  },
  other: {
    name: 'Other',
    category: 'maternity',
    type: 'other',
    images: [
      'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?w=1920&h=1080&fit=crop&q=80',
      'https://images.unsplash.com/photo-1594633312681-425c7b97ccd1?w=1920&h=1080&fit=crop&q=80',
    ],
  },
  // Kids sub-categories
  'everyday-wear': {
    name: 'Everyday Wear',
    category: 'baby',
    type: 'everyday',
    images: [
      'https://images.unsplash.com/photo-1503454537195-1dcabb73ffb9?w=1920&h=1080&fit=crop&q=80',
      'https://images.unsplash.com/photo-1601925260368-ae2f83cf8b7f?w=1920&h=1080&fit=crop&q=80',
    ],
  },
  frocks: {
    name: 'Frocks',
    category: 'baby',
    type: 'frocks',
    images: [
      'https://images.unsplash.com/photo-1515488042361-ee00e0ddd4e4?w=1920&h=1080&fit=crop&q=80',
      'https://images.unsplash.com/photo-1503454537195-1dcabb73ffb9?w=1920&h=1080&fit=crop&q=80',
    ],
  },
  'festive-wear': {
    name: 'Festive Wear',
    category: 'baby',
    type: 'festive',
    images: [
      'https://images.unsplash.com/photo-1516627145497-ae6968895b74?w=1920&h=1080&fit=crop&q=80',
      'https://images.unsplash.com/photo-1601925260368-ae2f83cf8b7f?w=1920&h=1080&fit=crop&q=80',
    ],
  },
  outerwear: {
    name: 'Outerwear',
    category: 'baby',
    type: 'outerwear',
    images: [
      'https://images.unsplash.com/photo-1522771739844-6a9f6d5f14af?w=1920&h=1080&fit=crop&q=80',
      'https://images.unsplash.com/photo-1503454537195-1dcabb73ffb9?w=1920&h=1080&fit=crop&q=80',
    ],
  },
  sleepwear: {
    name: 'Sleepwear',
    category: 'baby',
    type: 'sleepwear',
    images: [
      'https://images.unsplash.com/photo-1515488042361-ee00e0ddd4e4?w=1920&h=1080&fit=crop&q=80',
      'https://images.unsplash.com/photo-1601925260368-ae2f83cf8b7f?w=1920&h=1080&fit=crop&q=80',
    ],
  },
  onesies: {
    name: 'Onesies',
    category: 'baby',
    type: 'onesies',
    images: [
      'https://images.unsplash.com/photo-1503454537195-1dcabb73ffb9?w=1920&h=1080&fit=crop&q=80',
      'https://images.unsplash.com/photo-1601925260368-ae2f83cf8b7f?w=1920&h=1080&fit=crop&q=80',
    ],
  },
  mittens: {
    name: 'Mittens',
    category: 'baby',
    type: 'mittens',
    images: [
      'https://images.unsplash.com/photo-1503454537195-1dcabb73ffb9?w=1920&h=1080&fit=crop&q=80',
      'https://images.unsplash.com/photo-1522771739844-6a9f6d5f14af?w=1920&h=1080&fit=crop&q=80',
    ],
  },
  undergarments: {
    name: 'Undergarments',
    category: 'baby',
    type: 'undergarments',
    images: [
      'https://images.unsplash.com/photo-1522771739844-6a9f6d5f14af?w=1920&h=1080&fit=crop&q=80',
      'https://images.unsplash.com/photo-1503454537195-1dcabb73ffb9?w=1920&h=1080&fit=crop&q=80',
    ],
  },
};

const Category = () => {
  const { categorySlug } = useParams();
  const [activeTab, setActiveTab] = useState('all');
  const [selectedSizes, setSelectedSizes] = useState([]);
  const [filters, setFilters] = useState({
    availability: ['In Stock'],
    priceRange: [0, 50000],
    productType: [],
    size: [],
    fabric: [],
  });
  const [isLoading, setIsLoading] = useState(false);
  const [showMobileFilters, setShowMobileFilters] = useState(false);

  const categoryInfo = categoryMap[categorySlug];

  // Filter tabs configuration with images
  const filterTabs = [
    {
      id: 'all',
      label: 'All',
      image: 'https://images.unsplash.com/photo-1594633312681-425c7b97ccd1?w=400&h=400&fit=crop&q=80',
    },
    {
      id: 'new-arrivals',
      label: 'New Arrivals',
      image: 'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?w=400&h=400&fit=crop&q=80',
    },
    {
      id: 'budget-friendly',
      label: 'Budget Friendly',
      image: 'https://images.unsplash.com/photo-1552902865-b72c031ac5ea?w=400&h=400&fit=crop&q=80',
    },
    {
      id: 'feeding-dresses',
      label: 'Feeding Dresses',
      image: 'https://images.unsplash.com/photo-1542272604-787c3835535d?w=400&h=400&fit=crop&q=80',
    },
    {
      id: 'trending',
      label: 'Trending',
      image: 'https://images.unsplash.com/photo-1555252333-9f8e92e65df9?w=400&h=400&fit=crop&q=80',
    },
  ];

  // Get all available sizes from products
  const availableSizes = useMemo(() => {
    if (!categoryInfo) return [];
    const categoryProducts = products.filter(
      (p) => p.category === categoryInfo.category
    );
    const sizes = new Set();
    categoryProducts.forEach((p) => {
      p.sizes?.forEach((s) => sizes.add(s));
    });
    return Array.from(sizes);
  }, [categoryInfo]);

  // Filter products based on category, tabs, sizes, and filters
  const filteredProducts = useMemo(() => {
    if (!categoryInfo) return [];

    let filtered = products.filter(
      (p) => p.category === categoryInfo.category
    );

    // Filter by tab
    if (activeTab === 'new-arrivals') {
      filtered = filtered.filter((p) => p.newArrival);
    } else if (activeTab === 'budget-friendly') {
      filtered = filtered.filter((p) => usdToInr(p.price) < 2000);
    } else if (activeTab === 'feeding-dresses') {
      filtered = filtered.filter(
        (p) =>
          p.name.toLowerCase().includes('feeding') ||
          p.name.toLowerCase().includes('nursing')
      );
    } else if (activeTab === 'trending') {
      filtered = filtered.filter((p) => p.trending);
    }

    // Filter by selected sizes
    if (selectedSizes.length > 0) {
      const isKidsCategory = categoryInfo.category === 'baby';
      filtered = filtered.filter((p) => {
        if (!p.sizes) return false;
        if (isKidsCategory) {
          // For kids category, normalize product sizes to match display sizes
          const normalizeSize = (size) => {
            if (size === '0-3M') return '0-3M';
            if (size === '3-6M' || size === '6-12M') return '6M';
            if (size === '12-18M' || size === '18-24M') return '1Y';
            if (size === '2Y' || size === '24M') return '2Y';
            if (size === '3Y' || size === '36M') return '3Y';
            if (size === '5Y' || size === '60M') return '5Y';
            return size;
          };
          return p.sizes.some((productSize) =>
            selectedSizes.includes(normalizeSize(productSize))
          );
        } else {
          return p.sizes.some((size) => selectedSizes.includes(size));
        }
      });
    }

    // Filter by availability
    if (filters.availability.length > 0) {
      // For demo purposes, assume all products are in stock
      // In a real app, you'd check product.stock or similar
      if (!filters.availability.includes('In Stock')) {
        filtered = [];
      }
    }

    // Filter by price range
    filtered = filtered.filter((p) => {
      const priceInr = usdToInr(p.price);
      return (
        priceInr >= filters.priceRange[0] &&
        priceInr <= filters.priceRange[1]
      );
    });

    // Filter by product type (simplified - based on name keywords)
    if (filters.productType.length > 0) {
      filtered = filtered.filter((p) => {
        const nameLower = p.name.toLowerCase();
        return filters.productType.some((type) =>
          nameLower.includes(type.toLowerCase())
        );
      });
    }

    // Filter by size (from sidebar)
    if (filters.size.length > 0) {
      filtered = filtered.filter((p) =>
        p.sizes?.some((size) => filters.size.includes(size))
      );
    }

    return filtered;
  }, [categoryInfo, activeTab, selectedSizes, filters]);

  if (!categoryInfo) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold mb-4 text-brown-900 dark:text-beige-50">
            Category Not Found
          </h1>
          <p className="text-brown-600 dark:text-beige-400">
            The category you're looking for doesn't exist.
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-beige-50 dark:bg-brown-950">
      {/* Hero Slider */}
      <CategoryHeroSlider
        categoryName={categoryInfo.name}
        images={categoryInfo.images}
      />

      {/* Filter Tabs */}
      <FilterTabs
        tabs={filterTabs}
        activeTab={activeTab}
        onTabChange={setActiveTab}
      />

      {/* Size Selector */}
      <SizeSelector
        sizes={availableSizes}
        selectedSizes={selectedSizes}
        onSizeToggle={(size) => {
          setSelectedSizes((prev) =>
            prev.includes(size)
              ? prev.filter((s) => s !== size)
              : [...prev, size]
          );
        }}
        isKidsCategory={categoryInfo.category === 'baby'}
      />

      {/* Main Content Area */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex flex-col lg:flex-row gap-8">
          {/* Mobile Filter Toggle Button */}
          <button
            onClick={() => setShowMobileFilters(!showMobileFilters)}
            className="lg:hidden flex items-center justify-center gap-2 w-full py-3 bg-brown-600 dark:bg-beige-400 text-beige-50 dark:text-brown-900 rounded-lg font-semibold hover:bg-brown-700 dark:hover:bg-beige-300 transition-colors mb-4"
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
                d="M3 4a1 1 0 011-1h16a1 1 0 011 1v2.586a1 1 0 01-.293.707l-6.414 6.414a1 1 0 00-.293.707V17l-4 4v-6.586a1 1 0 00-.293-.707L3.293 7.293A1 1 0 013 6.586V4z"
              />
            </svg>
            {showMobileFilters ? 'Hide Filters' : 'Show Filters'}
          </button>

          {/* Left Column - Filters Sidebar */}
          <aside className={`w-full lg:w-1/4 ${showMobileFilters ? 'block' : 'hidden lg:block'}`}>
                <div className="bg-beige-100 dark:bg-brown-900 rounded-lg p-6">
                  <div className="flex items-center justify-between mb-6">
                    <h2 className="font-serif text-xl font-bold text-brown-900 dark:text-beige-50">
                      Filters
                    </h2>
                    <button
                      onClick={() => setShowMobileFilters(false)}
                      className="lg:hidden text-brown-600 dark:text-beige-400 hover:text-brown-800 dark:hover:text-beige-200"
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
                  </div>
                  <FilterSidebar filters={filters} onFilterChange={setFilters} />
                </div>
          </aside>

          {/* Right Column - Product Grid */}
          <main className="w-full lg:w-3/4">
            <div className="mb-6 flex items-center justify-between">
              <h2 className="font-serif text-2xl font-bold text-brown-900 dark:text-beige-50">
                {filteredProducts.length} Products
              </h2>
            </div>
            <ProductGrid products={filteredProducts} isLoading={isLoading} />
          </main>
        </div>
      </div>
    </div>
  );
};

export default Category;

