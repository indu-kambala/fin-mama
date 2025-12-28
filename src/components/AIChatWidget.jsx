import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const AIChatWidget = ({ productName }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState([
    {
      id: 1,
      text: `Hi! I'm here to help you with any questions about ${productName}. What would you like to know?`,
      sender: 'ai',
    },
  ]);
  const [inputMessage, setInputMessage] = useState('');

  const handleSend = (e) => {
    e.preventDefault();
    if (!inputMessage.trim()) return;

    const userMessage = {
      id: messages.length + 1,
      text: inputMessage,
      sender: 'user',
    };

    setMessages([...messages, userMessage]);
    setInputMessage('');

    // Simulate AI response
    setTimeout(() => {
      const aiResponse = {
        id: messages.length + 2,
        text: getAIResponse(inputMessage),
        sender: 'ai',
      };
      setMessages((prev) => [...prev, aiResponse]);
    }, 1000);
  };

  const getAIResponse = (question) => {
    const lowerQuestion = question.toLowerCase();
    
    if (lowerQuestion.includes('size') || lowerQuestion.includes('fit')) {
      return 'This product comes in multiple sizes. I recommend checking our size guide for the best fit. The fabric is stretchable and comfortable.';
    } else if (lowerQuestion.includes('material') || lowerQuestion.includes('fabric') || lowerQuestion.includes('cotton')) {
      return 'This product is made from 100% soft breathable cotton, ensuring maximum comfort and quality.';
    } else if (lowerQuestion.includes('wash') || lowerQuestion.includes('care')) {
      return 'We recommend gentle machine wash in cold water and air dry for best results. Avoid using bleach.';
    } else if (lowerQuestion.includes('shipping') || lowerQuestion.includes('delivery')) {
      return 'We offer free shipping on orders over ₹5,000. Standard delivery takes 3-5 business days.';
    } else if (lowerQuestion.includes('return') || lowerQuestion.includes('exchange')) {
      return 'We have a 30-day return policy. Items must be unworn and in original packaging for returns.';
    } else if (lowerQuestion.includes('price') || lowerQuestion.includes('cost')) {
      return 'The price is displayed on the product page. We also offer discounts on bulk orders.';
    } else {
      return 'Thank you for your question! For more specific details, please check the product specifications or contact our customer support team.';
    }
  };

  return (
    <>
      {/* Chat Button */}
      <motion.button
        onClick={() => setIsOpen(!isOpen)}
        className="fixed bottom-6 right-6 z-50 bg-brown-600 dark:bg-beige-400 text-beige-50 dark:text-brown-900 p-4 rounded-full shadow-lg hover:shadow-xl transition-all"
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
      >
        {isOpen ? (
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
          </svg>
        ) : (
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 10h.01M12 10h.01M16 10h.01M9 16H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-5l-5 5v-5z" />
          </svg>
        )}
      </motion.button>

      {/* Chat Window */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.9 }}
            className="fixed bottom-24 right-6 z-50 w-96 h-[500px] bg-beige-50 dark:bg-brown-900 rounded-2xl shadow-2xl flex flex-col border border-brown-200 dark:border-brown-700"
          >
            {/* Header */}
            <div className="bg-brown-600 dark:bg-beige-400 text-beige-50 dark:text-brown-900 p-4 rounded-t-2xl">
              <h3 className="font-semibold">AI Assistant</h3>
              <p className="text-sm opacity-90">Ask me anything about this product</p>
            </div>

            {/* Messages */}
            <div className="flex-1 overflow-y-auto p-4 space-y-4">
              {messages.map((message) => (
                <div
                  key={message.id}
                  className={`flex ${message.sender === 'user' ? 'justify-end' : 'justify-start'}`}
                >
                  <div
                    className={`max-w-[80%] rounded-lg p-3 ${
                      message.sender === 'user'
                        ? 'bg-brown-600 dark:bg-beige-400 text-beige-50 dark:text-brown-900'
                        : 'bg-beige-200 dark:bg-brown-800 text-brown-900 dark:text-beige-50'
                    }`}
                  >
                    <p className="text-sm">{message.text}</p>
                  </div>
                </div>
              ))}
            </div>

            {/* Input */}
            <form onSubmit={handleSend} className="p-4 border-t border-brown-200 dark:border-brown-700">
              <div className="flex gap-2">
                <input
                  type="text"
                  value={inputMessage}
                  onChange={(e) => setInputMessage(e.target.value)}
                  placeholder="Ask a question..."
                  className="flex-1 px-4 py-2 rounded-lg bg-beige-100 dark:bg-brown-800 border border-brown-200 dark:border-brown-700 focus:outline-none focus:ring-2 focus:ring-brown-400 dark:focus:ring-beige-500 text-brown-900 dark:text-beige-50"
                />
                <button
                  type="submit"
                  className="bg-brown-600 dark:bg-beige-400 text-beige-50 dark:text-brown-900 px-4 py-2 rounded-lg hover:bg-brown-700 dark:hover:bg-beige-300 transition-colors"
                >
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" />
                  </svg>
                </button>
              </div>
            </form>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default AIChatWidget;



