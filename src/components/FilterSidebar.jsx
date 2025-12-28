import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const FilterSidebar = ({ filters, onFilterChange }) => {
  const [openSections, setOpenSections] = useState({
    availability: true,
    price: true,
    productType: true,
    size: true,
    fabric: true,
  });

  const toggleSection = (section) => {
    setOpenSections((prev) => ({
      ...prev,
      [section]: !prev[section],
    }));
  };

  const FilterSection = ({ title, sectionKey, children }) => (
    <div className="border-b border-brown-200 dark:border-brown-700 pb-4 mb-4">
      <button
        onClick={() => toggleSection(sectionKey)}
        className="w-full flex items-center justify-between py-3 text-left"
      >
        <h3 className="font-semibold text-brown-900 dark:text-beige-50">
          {title}
        </h3>
        <motion.svg
          animate={{ rotate: openSections[sectionKey] ? 180 : 0 }}
          transition={{ duration: 0.2 }}
          className="w-5 h-5 text-brown-600 dark:text-beige-400"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M19 9l-7 7-7-7"
          />
        </motion.svg>
      </button>
      <AnimatePresence>
        {openSections[sectionKey] && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="overflow-hidden"
          >
            {children}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );

  return (
    <div className="sticky top-[180px] h-[calc(100vh-200px)] overflow-y-auto scrollbar-thin scrollbar-thumb-brown-400 dark:scrollbar-thumb-brown-600 scrollbar-track-beige-100 dark:scrollbar-track-brown-800 pr-4">
      <div className="space-y-2">
        {/* Availability */}
        <FilterSection title="Availability" sectionKey="availability">
          <div className="space-y-2 pt-2">
            {['In Stock', 'Out of Stock'].map((option) => (
              <label
                key={option}
                className="flex items-center space-x-2 cursor-pointer group"
              >
                <input
                  type="checkbox"
                  checked={filters.availability.includes(option)}
                  onChange={(e) => {
                    const newAvailability = e.target.checked
                      ? [...filters.availability, option]
                      : filters.availability.filter((a) => a !== option);
                    onFilterChange({ ...filters, availability: newAvailability });
                  }}
                  className="w-4 h-4 text-brown-600 dark:text-beige-400 border-brown-300 dark:border-brown-600 rounded focus:ring-brown-500 dark:focus:ring-beige-400"
                />
                <span className="text-brown-700 dark:text-beige-300 group-hover:text-brown-900 dark:group-hover:text-beige-50">
                  {option}
                </span>
              </label>
            ))}
          </div>
        </FilterSection>

        {/* Price Range */}
        <FilterSection title="Price" sectionKey="price">
          <div className="pt-2 space-y-4">
            <div className="flex items-center gap-2 mb-3">
              <input
                type="number"
                min="0"
                max={filters.priceRange[1]}
                value={filters.priceRange[0]}
                onChange={(e) => {
                  const value = Math.max(0, Math.min(parseInt(e.target.value) || 0, filters.priceRange[1]));
                  onFilterChange({
                    ...filters,
                    priceRange: [value, filters.priceRange[1]],
                  });
                }}
                className="w-full px-3 py-2 border border-brown-300 dark:border-brown-600 rounded-lg bg-beige-50 dark:bg-brown-800 text-brown-900 dark:text-beige-50 focus:outline-none focus:ring-2 focus:ring-brown-500 dark:focus:ring-beige-400"
                placeholder="Min"
              />
              <span className="text-brown-600 dark:text-beige-400">-</span>
              <input
                type="number"
                min={filters.priceRange[0]}
                max="50000"
                value={filters.priceRange[1]}
                onChange={(e) => {
                  const value = Math.max(filters.priceRange[0], Math.min(parseInt(e.target.value) || 50000, 50000));
                  onFilterChange({
                    ...filters,
                    priceRange: [filters.priceRange[0], value],
                  });
                }}
                className="w-full px-3 py-2 border border-brown-300 dark:border-brown-600 rounded-lg bg-beige-50 dark:bg-brown-800 text-brown-900 dark:text-beige-50 focus:outline-none focus:ring-2 focus:ring-brown-500 dark:focus:ring-beige-400"
                placeholder="Max"
              />
            </div>
            <div className="flex justify-between text-xs text-brown-500 dark:text-beige-500">
              <span>₹{filters.priceRange[0].toLocaleString()}</span>
              <span>₹{filters.priceRange[1].toLocaleString()}</span>
            </div>
            <input
              type="range"
              min="0"
              max="50000"
              step="100"
              value={filters.priceRange[0]}
              onChange={(e) =>
                onFilterChange({
                  ...filters,
                  priceRange: [
                    parseInt(e.target.value),
                    filters.priceRange[1],
                  ],
                })
              }
              className="w-full h-2 bg-brown-200 dark:bg-brown-700 rounded-lg appearance-none cursor-pointer accent-brown-600 dark:accent-beige-400"
            />
            <input
              type="range"
              min="0"
              max="50000"
              step="100"
              value={filters.priceRange[1]}
              onChange={(e) =>
                onFilterChange({
                  ...filters,
                  priceRange: [
                    filters.priceRange[0],
                    parseInt(e.target.value),
                  ],
                })
              }
              className="w-full h-2 bg-brown-200 dark:bg-brown-700 rounded-lg appearance-none cursor-pointer accent-brown-600 dark:accent-beige-400"
            />
          </div>
        </FilterSection>

        {/* Product Type */}
        <FilterSection title="Product Type" sectionKey="productType">
          <div className="space-y-2 pt-2">
            {['Dresses', 'Tops', 'Bottoms', 'Outerwear', 'Accessories'].map(
              (type) => (
                <label
                  key={type}
                  className="flex items-center space-x-2 cursor-pointer group"
                >
                  <input
                    type="checkbox"
                    checked={filters.productType.includes(type)}
                    onChange={(e) => {
                      const newProductType = e.target.checked
                        ? [...filters.productType, type]
                        : filters.productType.filter((t) => t !== type);
                      onFilterChange({
                        ...filters,
                        productType: newProductType,
                      });
                    }}
                    className="w-4 h-4 text-brown-600 dark:text-beige-400 border-brown-300 dark:border-brown-600 rounded focus:ring-brown-500 dark:focus:ring-beige-400"
                  />
                  <span className="text-brown-700 dark:text-beige-300 group-hover:text-brown-900 dark:group-hover:text-beige-50">
                    {type}
                  </span>
                </label>
              )
            )}
          </div>
        </FilterSection>

        {/* Size */}
        <FilterSection title="Size" sectionKey="size">
          <div className="space-y-2 pt-2">
            {['S', 'M', 'L', 'XL', 'XXL', '3XL', '4XL', '5XL', 'CS'].map(
              (size) => (
                <label
                  key={size}
                  className="flex items-center space-x-2 cursor-pointer group"
                >
                  <input
                    type="checkbox"
                    checked={filters.size.includes(size)}
                    onChange={(e) => {
                      const newSize = e.target.checked
                        ? [...filters.size, size]
                        : filters.size.filter((s) => s !== size);
                      onFilterChange({ ...filters, size: newSize });
                    }}
                    className="w-4 h-4 text-brown-600 dark:text-beige-400 border-brown-300 dark:border-brown-600 rounded focus:ring-brown-500 dark:focus:ring-beige-400"
                  />
                  <span className="text-brown-700 dark:text-beige-300 group-hover:text-brown-900 dark:group-hover:text-beige-50">
                    {size}
                  </span>
                </label>
              )
            )}
          </div>
        </FilterSection>

        {/* Fabric */}
        <FilterSection title="Fabric" sectionKey="fabric">
          <div className="space-y-2 pt-2">
            {[
              'Cotton',
              'Linen',
              'Silk',
              'Polyester',
              'Blend',
              'Organic',
            ].map((fabric) => (
              <label
                key={fabric}
                className="flex items-center space-x-2 cursor-pointer group"
              >
                <input
                  type="checkbox"
                  checked={filters.fabric.includes(fabric)}
                  onChange={(e) => {
                    const newFabric = e.target.checked
                      ? [...filters.fabric, fabric]
                      : filters.fabric.filter((f) => f !== fabric);
                    onFilterChange({ ...filters, fabric: newFabric });
                  }}
                  className="w-4 h-4 text-brown-600 dark:text-beige-400 border-brown-300 dark:border-brown-600 rounded focus:ring-brown-500 dark:focus:ring-beige-400"
                />
                <span className="text-brown-700 dark:text-beige-300 group-hover:text-brown-900 dark:group-hover:text-beige-50">
                  {fabric}
                </span>
              </label>
            ))}
          </div>
        </FilterSection>
      </div>

      {/* Clear Filters Button */}
      <button
        onClick={() =>
          onFilterChange({
            availability: ['In Stock', 'Out of Stock'],
            priceRange: [0, 50000],
            productType: [],
            size: [],
            fabric: [],
          })
        }
        className="w-full mt-6 py-2 px-4 bg-brown-200 dark:bg-brown-800 text-brown-800 dark:text-beige-200 rounded-lg font-semibold hover:bg-brown-300 dark:hover:bg-brown-700 transition-colors"
      >
        Clear All Filters
      </button>
    </div>
  );
};

export default FilterSidebar;

