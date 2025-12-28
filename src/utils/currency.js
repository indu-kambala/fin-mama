// Currency utility functions
export const formatPrice = (price) => {
  return `₹${price.toFixed(2)}`;
};

export const formatPriceWithCommas = (price) => {
  return `₹${price.toLocaleString('en-IN', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
};

// Convert USD prices to INR (assuming 1 USD = 83 INR)
export const usdToInr = (usdPrice) => {
  return usdPrice * 83;
};



