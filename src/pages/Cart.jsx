import { Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useApp } from '../context/AppContext';
import { formatPriceWithCommas, usdToInr } from '../utils/currency';

const Cart = () => {
  const { cart, removeFromCart, updateCartQuantity } = useApp();
  const navigate = useNavigate();

  const subtotal = cart.reduce((sum, item) => sum + usdToInr(item.price) * item.quantity, 0);
  const shipping = subtotal > 5000 ? 0 : 500;
  const total = subtotal + shipping;

  if (cart.length === 0) {
    return (
      <div className="min-h-screen py-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto text-center">
          <h1 className="font-serif text-4xl md:text-5xl font-bold text-brown-900 dark:text-beige-50 mb-4">
            Your Cart is Empty
          </h1>
          <p className="text-brown-600 dark:text-beige-400 mb-8">
            Start shopping to add items to your cart.
          </p>
          <Link
            to="/"
            className="inline-block bg-brown-600 dark:bg-beige-400 text-beige-50 dark:text-brown-900 px-8 py-4 rounded-lg font-semibold text-lg hover:bg-brown-700 dark:hover:bg-beige-300 transition-colors"
          >
            Continue Shopping
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <h1 className="font-serif text-4xl md:text-5xl font-bold text-brown-900 dark:text-beige-50 mb-12">
          Shopping Cart
        </h1>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Cart Items */}
          <div className="lg:col-span-2 space-y-4">
            {cart.map((item) => (
              <motion.div
                key={`${item.id}-${item.size}`}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                className="flex flex-col sm:flex-row gap-4 bg-beige-100 dark:bg-brown-800 p-6 rounded-2xl"
              >
                <img
                  src={item.images[0]}
                  alt={item.name}
                  className="w-full sm:w-32 h-48 sm:h-32 object-cover rounded-lg"
                />
                <div className="flex-1">
                  <h3 className="font-serif text-xl font-semibold text-brown-900 dark:text-beige-50 mb-2">
                    {item.name}
                  </h3>
                  <p className="text-brown-600 dark:text-beige-400 mb-2">
                    Size: {item.size}
                  </p>
                  <p className="text-lg font-semibold text-brown-800 dark:text-beige-200 mb-4">
                    {formatPriceWithCommas(usdToInr(item.price))}
                  </p>
                  <div className="flex items-center space-x-4">
                    <div className="flex items-center space-x-2">
                      <button
                        onClick={() => updateCartQuantity(item.id, item.size, item.quantity - 1)}
                        className="p-1 rounded border border-brown-200 dark:border-brown-700 hover:bg-brown-100 dark:hover:bg-brown-700"
                      >
                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20 12H4" />
                        </svg>
                      </button>
                      <span className="w-8 text-center font-semibold">{item.quantity}</span>
                      <button
                        onClick={() => updateCartQuantity(item.id, item.size, item.quantity + 1)}
                        className="p-1 rounded border border-brown-200 dark:border-brown-700 hover:bg-brown-100 dark:hover:bg-brown-700"
                      >
                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
                        </svg>
                      </button>
                    </div>
                    <button
                      onClick={() => removeFromCart(item.id, item.size)}
                      className="text-red-600 dark:text-red-400 hover:text-red-800 dark:hover:text-red-300"
                    >
                      Remove
                    </button>
                  </div>
                </div>
                <div className="text-right">
                  <p className="text-xl font-bold text-brown-900 dark:text-beige-50">
                    {formatPriceWithCommas(usdToInr(item.price) * item.quantity)}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>

          {/* Order Summary */}
          <div className="lg:col-span-1">
            <div className="bg-beige-100 dark:bg-brown-800 p-6 rounded-2xl sticky top-24">
              <h2 className="font-serif text-2xl font-bold text-brown-900 dark:text-beige-50 mb-6">
                Order Summary
              </h2>
              <div className="space-y-4 mb-6">
                <div className="flex justify-between text-brown-700 dark:text-beige-300">
                  <span>Subtotal</span>
                  <span>{formatPriceWithCommas(subtotal)}</span>
                </div>
                <div className="flex justify-between text-brown-700 dark:text-beige-300">
                  <span>Shipping</span>
                  <span>{shipping === 0 ? 'Free' : formatPriceWithCommas(shipping)}</span>
                </div>
                {subtotal < 5000 && (
                  <p className="text-sm text-brown-600 dark:text-beige-400">
                    Add {formatPriceWithCommas(5000 - subtotal)} more for free shipping!
                  </p>
                )}
                <div className="border-t border-brown-200 dark:border-brown-700 pt-4">
                  <div className="flex justify-between text-lg font-bold text-brown-900 dark:text-beige-50">
                    <span>Total</span>
                    <span>{formatPriceWithCommas(total)}</span>
                  </div>
                </div>
              </div>
              <button 
                onClick={() => navigate('/checkout')}
                className="w-full bg-brown-600 dark:bg-beige-400 text-beige-50 dark:text-brown-900 py-4 rounded-lg font-semibold text-lg hover:bg-brown-700 dark:hover:bg-beige-300 transition-colors"
              >
                Proceed to Checkout
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Cart;

