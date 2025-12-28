import { useState } from 'react';
import { motion } from 'framer-motion';

const ReviewsSection = ({ productId }) => {
  const [reviews, setReviews] = useState([
    {
      id: 1,
      name: 'Priya Sharma',
      rating: 5,
      date: '2024-01-15',
      comment: 'Absolutely love this dress! The fabric is so soft and comfortable. Perfect fit and great quality.',
      verified: true,
    },
    {
      id: 2,
      name: 'Anjali Patel',
      rating: 5,
      date: '2024-01-10',
      comment: 'Beautiful dress, exactly as shown. The material is breathable and perfect for pregnancy. Highly recommend!',
      verified: true,
    },
    {
      id: 3,
      name: 'Meera Singh',
      rating: 4,
      date: '2024-01-05',
      comment: 'Good quality and comfortable. The sizing is accurate. Would buy again.',
      verified: false,
    },
  ]);

  const [newReview, setNewReview] = useState({
    name: '',
    rating: 5,
    comment: '',
  });

  const averageRating = reviews.reduce((sum, r) => sum + r.rating, 0) / reviews.length;

  const handleSubmitReview = (e) => {
    e.preventDefault();
    if (newReview.name && newReview.comment) {
      setReviews([
        {
          id: reviews.length + 1,
          ...newReview,
          date: new Date().toISOString().split('T')[0],
          verified: false,
        },
        ...reviews,
      ]);
      setNewReview({ name: '', rating: 5, comment: '' });
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className="bg-beige-100 dark:bg-brown-800 p-6 md:p-8 rounded-2xl"
    >
      <h2 className="font-serif text-2xl md:text-3xl font-bold text-brown-900 dark:text-beige-50 mb-6">
        Customer Reviews
      </h2>

      {/* Rating Summary */}
      <div className="flex items-center gap-6 mb-8 pb-6 border-b border-brown-200 dark:border-brown-700">
        <div className="text-center">
          <div className="text-4xl font-bold text-brown-900 dark:text-beige-50">
            {averageRating.toFixed(1)}
          </div>
          <div className="flex items-center justify-center mt-2">
            {[...Array(5)].map((_, i) => (
              <svg
                key={i}
                className={`w-5 h-5 ${i < Math.round(averageRating) ? 'text-yellow-400' : 'text-brown-300 dark:text-brown-600'}`}
                fill="currentColor"
                viewBox="0 0 20 20"
              >
                <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
              </svg>
            ))}
          </div>
          <div className="text-sm text-brown-600 dark:text-beige-400 mt-1">
            {reviews.length} reviews
          </div>
        </div>
      </div>

      {/* Add Review Form */}
      <form onSubmit={handleSubmitReview} className="mb-8 p-4 bg-beige-50 dark:bg-brown-900 rounded-lg">
        <h3 className="font-semibold text-brown-900 dark:text-beige-50 mb-4">Write a Review</h3>
        <div className="space-y-4">
          <input
            type="text"
            placeholder="Your Name"
            value={newReview.name}
            onChange={(e) => setNewReview({ ...newReview, name: e.target.value })}
            className="w-full px-4 py-2 rounded-lg bg-beige-100 dark:bg-brown-800 border border-brown-200 dark:border-brown-700 focus:outline-none focus:ring-2 focus:ring-brown-400 dark:focus:ring-beige-500 text-brown-900 dark:text-beige-50"
            required
          />
          <div>
            <label className="block text-sm font-semibold text-brown-700 dark:text-beige-300 mb-2">
              Rating
            </label>
            <div className="flex gap-2">
              {[1, 2, 3, 4, 5].map((rating) => (
                <button
                  key={rating}
                  type="button"
                  onClick={() => setNewReview({ ...newReview, rating })}
                  className={`w-10 h-10 rounded-full ${
                    newReview.rating >= rating
                      ? 'bg-yellow-400 text-brown-900'
                      : 'bg-brown-200 dark:bg-brown-700 text-brown-400'
                  }`}
                >
                  ★
                </button>
              ))}
            </div>
          </div>
          <textarea
            placeholder="Write your review..."
            value={newReview.comment}
            onChange={(e) => setNewReview({ ...newReview, comment: e.target.value })}
            rows="4"
            className="w-full px-4 py-2 rounded-lg bg-beige-100 dark:bg-brown-800 border border-brown-200 dark:border-brown-700 focus:outline-none focus:ring-2 focus:ring-brown-400 dark:focus:ring-beige-500 text-brown-900 dark:text-beige-50"
            required
          />
          <button
            type="submit"
            className="bg-brown-600 dark:bg-beige-400 text-beige-50 dark:text-brown-900 px-6 py-2 rounded-lg font-semibold hover:bg-brown-700 dark:hover:bg-beige-300 transition-colors"
          >
            Submit Review
          </button>
        </div>
      </form>

      {/* Reviews List */}
      <div className="space-y-6">
        {reviews.map((review) => (
          <div key={review.id} className="border-b border-brown-200 dark:border-brown-700 pb-6 last:border-0">
            <div className="flex items-start justify-between mb-2">
              <div>
                <div className="flex items-center gap-2">
                  <h4 className="font-semibold text-brown-900 dark:text-beige-50">
                    {review.name}
                  </h4>
                  {review.verified && (
                    <span className="text-xs bg-green-100 dark:bg-green-900 text-green-800 dark:text-green-200 px-2 py-1 rounded">
                      Verified Purchase
                    </span>
                  )}
                </div>
                <div className="flex items-center gap-2 mt-1">
                  <div className="flex">
                    {[...Array(5)].map((_, i) => (
                      <svg
                        key={i}
                        className={`w-4 h-4 ${i < review.rating ? 'text-yellow-400' : 'text-brown-300 dark:text-brown-600'}`}
                        fill="currentColor"
                        viewBox="0 0 20 20"
                      >
                        <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                      </svg>
                    ))}
                  </div>
                  <span className="text-sm text-brown-600 dark:text-beige-400">
                    {new Date(review.date).toLocaleDateString('en-IN', {
                      year: 'numeric',
                      month: 'long',
                      day: 'numeric',
                    })}
                  </span>
                </div>
              </div>
            </div>
            <p className="text-brown-700 dark:text-beige-300 mt-2">{review.comment}</p>
          </div>
        ))}
      </div>
    </motion.div>
  );
};

export default ReviewsSection;



