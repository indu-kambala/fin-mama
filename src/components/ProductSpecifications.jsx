import { motion } from 'framer-motion';

const ProductSpecifications = ({ specifications }) => {
  if (!specifications) return null;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className="bg-beige-100 dark:bg-brown-800 p-6 md:p-8 rounded-2xl"
    >
      <h2 className="font-serif text-2xl md:text-3xl font-bold text-brown-900 dark:text-beige-50 mb-6">
        Product Details
      </h2>
      
      {specifications.keyHighlights && (
        <div className="mb-6">
          <h3 className="font-semibold text-lg text-brown-800 dark:text-beige-200 mb-3">
            Key Highlights
          </h3>
          <ul className="list-disc list-inside space-y-2 text-brown-700 dark:text-beige-300">
            {specifications.keyHighlights.map((highlight, index) => (
              <li key={index}>{highlight}</li>
            ))}
          </ul>
        </div>
      )}

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {Object.entries(specifications).map(([key, value]) => {
          if (key === 'keyHighlights') return null;
          return (
            <div key={key} className="border-b border-brown-200 dark:border-brown-700 pb-3">
              <span className="font-semibold text-brown-800 dark:text-beige-200 capitalize">
                {key.replace(/([A-Z])/g, ' $1').trim()}:{' '}
              </span>
              <span className="text-brown-700 dark:text-beige-300">{value}</span>
            </div>
          );
        })}
      </div>
    </motion.div>
  );
};

export default ProductSpecifications;



