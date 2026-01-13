'use client';

import { motion, AnimatePresence } from 'framer-motion';
import { Sketch } from '@/lib/types';
import { useStore } from '@/lib/store';

const backdropVariants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1 }
};

const modalVariants = {
  hidden: {
    opacity: 0,
    scale: 0.8,
    y: 50
  },
  visible: {
    opacity: 1,
    scale: 1,
    y: 0,
    transition: {
      type: "spring",
      damping: 25,
      stiffness: 300
    }
  },
  exit: {
    opacity: 0,
    scale: 0.8,
    y: 50,
    transition: {
      duration: 0.2
    }
  }
};

export default function SketchModal() {
  const { modal, closeModal, addToCart } = useStore();

  if (!modal.selectedSketch) return null;

  const sketch = modal.selectedSketch;

  const handleBackdropClick = (e: React.MouseEvent) => {
    if (e.target === e.currentTarget) {
      closeModal();
    }
  };

  const handleAddToCart = () => {
    addToCart(sketch);
    closeModal();
  };

  return (
    <AnimatePresence>
      {modal.isOpen && (
        <motion.div
          variants={backdropVariants}
          initial="hidden"
          animate="visible"
          exit="hidden"
          className="fixed inset-0 bg-black bg-opacity-50 backdrop-blur-sm z-50 flex items-center justify-center p-4"
          onClick={handleBackdropClick}
        >
          <motion.div
            variants={modalVariants}
            initial="hidden"
            animate="visible"
            exit="exit"
            className="bg-white rounded-2xl max-w-4xl w-full max-h-[90vh] overflow-hidden shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex flex-col lg:flex-row">
              {/* Image Section */}
              <div className="lg:w-1/2 relative">
                <div className="aspect-square bg-gradient-to-br from-purple-50 to-purple-100 flex items-center justify-center">
                  <span className="text-9xl">{sketch.emoji}</span>
                </div>
              </div>

              {/* Content Section */}
              <div className="lg:w-1/2 p-8 flex flex-col">
                {/* Close Button */}
                <button
                  onClick={closeModal}
                  className="self-end mb-4 p-2 hover:bg-gray-100 rounded-full transition-colors duration-200"
                  aria-label="Close modal"
                >
                  <span className="text-2xl">✕</span>
                </button>

                {/* Content */}
                <div className="flex-1">
                  <div className="flex items-start justify-between mb-4">
                    <h2 className="text-3xl font-bold text-gray-900">
                      {sketch.title}
                    </h2>
                    <span className="text-3xl font-bold text-purple-600">
                      ${sketch.price}
                    </span>
                  </div>

                  <div className="mb-6">
                    <span className="inline-block bg-purple-100 text-purple-800 text-sm font-semibold px-3 py-1 rounded-full capitalize mb-4">
                      {sketch.category}
                    </span>
                    <p className="text-gray-600 text-lg leading-relaxed">
                      {sketch.description}
                    </p>
                  </div>

                  {/* Additional Details */}
                  <div className="space-y-3 mb-8">
                    <div className="flex justify-between">
                      <span className="text-gray-600">Medium:</span>
                      <span className="font-semibold">Sketch on paper</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">Size:</span>
                      <span className="font-semibold">11" x 14"</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">Year:</span>
                      <span className="font-semibold">2024</span>
                    </div>
                  </div>
                </div>

                {/* Action Buttons */}
                <div className="flex gap-4">
                  <motion.button
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    onClick={handleAddToCart}
                    className="flex-1 bg-gradient-to-r from-purple-600 to-purple-700 text-white py-4 px-6 rounded-xl font-semibold hover:from-purple-700 hover:to-purple-800 transition-all duration-300 shadow-lg hover:shadow-xl"
                  >
                    Add to Cart
                  </motion.button>

                  <motion.button
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    onClick={closeModal}
                    className="px-6 py-4 border-2 border-gray-300 text-gray-700 rounded-xl font-semibold hover:border-purple-400 hover:bg-purple-50 transition-all duration-300"
                  >
                    Close
                  </motion.button>
                </div>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
