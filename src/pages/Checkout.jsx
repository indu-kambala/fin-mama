import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useApp } from '../context/AppContext';
import { formatPriceWithCommas, usdToInr } from '../utils/currency';

const Checkout = () => {
  const { cart } = useApp();
  const navigate = useNavigate();
  
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    address: '',
    city: '',
    state: '',
    zipCode: '',
    country: 'India',
    paymentMethod: 'card',
  });

  const subtotal = cart.reduce((sum, item) => sum + usdToInr(item.price) * item.quantity, 0);
  const shipping = subtotal > 5000 ? 0 : 500;
  const total = subtotal + shipping;

  const handleInputChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // Handle order submission here
    alert('Order placed successfully!');
    navigate('/');
  };

  if (cart.length === 0) {
    return (
      <div className="min-h-screen py-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto text-center">
          <h1 className="font-serif text-4xl md:text-5xl font-bold text-brown-900 dark:text-beige-50 mb-4">
            Your Cart is Empty
          </h1>
          <p className="text-brown-600 dark:text-beige-400 mb-8">
            Add items to your cart before checkout.
          </p>
          <button
            onClick={() => navigate('/')}
            className="inline-block bg-brown-600 dark:bg-beige-400 text-beige-50 dark:text-brown-900 px-8 py-4 rounded-lg font-semibold text-lg hover:bg-brown-700 dark:hover:bg-beige-300 transition-colors"
          >
            Continue Shopping
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <h1 className="font-serif text-4xl md:text-5xl font-bold text-brown-900 dark:text-beige-50 mb-12">
          Checkout
        </h1>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Checkout Form */}
          <div className="lg:col-span-2 space-y-8">
            {/* Shipping Information */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="bg-beige-100 dark:bg-brown-800 p-6 rounded-2xl"
            >
              <h2 className="font-serif text-2xl font-bold text-brown-900 dark:text-beige-50 mb-6">
                Shipping Information
              </h2>
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-semibold text-brown-700 dark:text-beige-300 mb-2">
                      First Name *
                    </label>
                    <input
                      type="text"
                      name="firstName"
                      value={formData.firstName}
                      onChange={handleInputChange}
                      required
                      className="w-full px-4 py-2 rounded-lg bg-beige-50 dark:bg-brown-900 border border-brown-200 dark:border-brown-700 focus:outline-none focus:ring-2 focus:ring-brown-400 dark:focus:ring-beige-500 text-brown-900 dark:text-beige-50"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-brown-700 dark:text-beige-300 mb-2">
                      Last Name *
                    </label>
                    <input
                      type="text"
                      name="lastName"
                      value={formData.lastName}
                      onChange={handleInputChange}
                      required
                      className="w-full px-4 py-2 rounded-lg bg-beige-50 dark:bg-brown-900 border border-brown-200 dark:border-brown-700 focus:outline-none focus:ring-2 focus:ring-brown-400 dark:focus:ring-beige-500 text-brown-900 dark:text-beige-50"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-semibold text-brown-700 dark:text-beige-300 mb-2">
                    Email *
                  </label>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleInputChange}
                    required
                    className="w-full px-4 py-2 rounded-lg bg-beige-50 dark:bg-brown-900 border border-brown-200 dark:border-brown-700 focus:outline-none focus:ring-2 focus:ring-brown-400 dark:focus:ring-beige-500 text-brown-900 dark:text-beige-50"
                  />
                </div>

                <div>
                  <label className="block text-sm font-semibold text-brown-700 dark:text-beige-300 mb-2">
                    Phone Number *
                  </label>
                  <input
                    type="tel"
                    name="phone"
                    value={formData.phone}
                    onChange={handleInputChange}
                    required
                    className="w-full px-4 py-2 rounded-lg bg-beige-50 dark:bg-brown-900 border border-brown-200 dark:border-brown-700 focus:outline-none focus:ring-2 focus:ring-brown-400 dark:focus:ring-beige-500 text-brown-900 dark:text-beige-50"
                  />
                </div>

                <div>
                  <label className="block text-sm font-semibold text-brown-700 dark:text-beige-300 mb-2">
                    Address *
                  </label>
                  <textarea
                    name="address"
                    value={formData.address}
                    onChange={handleInputChange}
                    required
                    rows="3"
                    className="w-full px-4 py-2 rounded-lg bg-beige-50 dark:bg-brown-900 border border-brown-200 dark:border-brown-700 focus:outline-none focus:ring-2 focus:ring-brown-400 dark:focus:ring-beige-500 text-brown-900 dark:text-beige-50"
                  />
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div>
                    <label className="block text-sm font-semibold text-brown-700 dark:text-beige-300 mb-2">
                      City *
                    </label>
                    <input
                      type="text"
                      name="city"
                      value={formData.city}
                      onChange={handleInputChange}
                      required
                      className="w-full px-4 py-2 rounded-lg bg-beige-50 dark:bg-brown-900 border border-brown-200 dark:border-brown-700 focus:outline-none focus:ring-2 focus:ring-brown-400 dark:focus:ring-beige-500 text-brown-900 dark:text-beige-50"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-brown-700 dark:text-beige-300 mb-2">
                      State *
                    </label>
                    <input
                      type="text"
                      name="state"
                      value={formData.state}
                      onChange={handleInputChange}
                      required
                      className="w-full px-4 py-2 rounded-lg bg-beige-50 dark:bg-brown-900 border border-brown-200 dark:border-brown-700 focus:outline-none focus:ring-2 focus:ring-brown-400 dark:focus:ring-beige-500 text-brown-900 dark:text-beige-50"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-brown-700 dark:text-beige-300 mb-2">
                      ZIP Code *
                    </label>
                    <input
                      type="text"
                      name="zipCode"
                      value={formData.zipCode}
                      onChange={handleInputChange}
                      required
                      className="w-full px-4 py-2 rounded-lg bg-beige-50 dark:bg-brown-900 border border-brown-200 dark:border-brown-700 focus:outline-none focus:ring-2 focus:ring-brown-400 dark:focus:ring-beige-500 text-brown-900 dark:text-beige-50"
                    />
                  </div>
                </div>

                {/* Payment Method */}
                <div className="pt-6 border-t border-brown-200 dark:border-brown-700">
                  <h3 className="font-serif text-xl font-bold text-brown-900 dark:text-beige-50 mb-4">
                    Payment Method
                  </h3>
                  <div className="space-y-3">
                    <label className="flex items-center space-x-3 p-4 rounded-lg border-2 border-brown-200 dark:border-brown-700 cursor-pointer hover:bg-beige-50 dark:hover:bg-brown-700">
                      <input
                        type="radio"
                        name="paymentMethod"
                        value="card"
                        checked={formData.paymentMethod === 'card'}
                        onChange={handleInputChange}
                        className="w-5 h-5 text-brown-600 dark:text-beige-400"
                      />
                      <span className="text-brown-900 dark:text-beige-50 font-medium">Credit/Debit Card</span>
                    </label>
                    <label className="flex items-center space-x-3 p-4 rounded-lg border-2 border-brown-200 dark:border-brown-700 cursor-pointer hover:bg-beige-50 dark:hover:bg-brown-700">
                      <input
                        type="radio"
                        name="paymentMethod"
                        value="upi"
                        checked={formData.paymentMethod === 'upi'}
                        onChange={handleInputChange}
                        className="w-5 h-5 text-brown-600 dark:text-beige-400"
                      />
                      <span className="text-brown-900 dark:text-beige-50 font-medium">UPI</span>
                    </label>
                    <label className="flex items-center space-x-3 p-4 rounded-lg border-2 border-brown-200 dark:border-brown-700 cursor-pointer hover:bg-beige-50 dark:hover:bg-brown-700">
                      <input
                        type="radio"
                        name="paymentMethod"
                        value="cod"
                        checked={formData.paymentMethod === 'cod'}
                        onChange={handleInputChange}
                        className="w-5 h-5 text-brown-600 dark:text-beige-400"
                      />
                      <span className="text-brown-900 dark:text-beige-50 font-medium">Cash on Delivery</span>
                    </label>
                  </div>
                </div>

                <button
                  type="submit"
                  className="w-full bg-brown-600 dark:bg-beige-400 text-beige-50 dark:text-brown-900 py-4 rounded-lg font-semibold text-lg hover:bg-brown-700 dark:hover:bg-beige-300 transition-colors mt-6"
                >
                  Place Order
                </button>
              </form>
            </motion.div>
          </div>

          {/* Order Summary */}
          <div className="lg:col-span-1">
            <div className="bg-beige-100 dark:bg-brown-800 p-6 rounded-2xl sticky top-24">
              <h2 className="font-serif text-2xl font-bold text-brown-900 dark:text-beige-50 mb-6">
                Order Summary
              </h2>
              
              {/* Cart Items */}
              <div className="space-y-4 mb-6 max-h-64 overflow-y-auto">
                {cart.map((item) => (
                  <div key={`${item.id}-${item.size}`} className="flex gap-3">
                    <img
                      src={item.images[0]}
                      alt={item.name}
                      className="w-16 h-16 object-cover rounded-lg"
                    />
                    <div className="flex-1">
                      <h4 className="font-semibold text-sm text-brown-900 dark:text-beige-50">
                        {item.name}
                      </h4>
                      <p className="text-xs text-brown-600 dark:text-beige-400">
                        Size: {item.size} × {item.quantity}
                      </p>
                      <p className="text-sm font-semibold text-brown-800 dark:text-beige-200">
                        {formatPriceWithCommas(usdToInr(item.price) * item.quantity)}
                      </p>
                    </div>
                  </div>
                ))}
              </div>

              <div className="space-y-4 mb-6 border-t border-brown-200 dark:border-brown-700 pt-4">
                <div className="flex justify-between text-brown-700 dark:text-beige-300">
                  <span>Subtotal</span>
                  <span>{formatPriceWithCommas(subtotal)}</span>
                </div>
                <div className="flex justify-between text-brown-700 dark:text-beige-300">
                  <span>Shipping</span>
                  <span>{shipping === 0 ? 'Free' : formatPriceWithCommas(shipping)}</span>
                </div>
                <div className="border-t border-brown-200 dark:border-brown-700 pt-4">
                  <div className="flex justify-between text-lg font-bold text-brown-900 dark:text-beige-50">
                    <span>Total</span>
                    <span>{formatPriceWithCommas(total)}</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Checkout;



