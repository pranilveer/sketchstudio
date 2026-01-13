'use client';

import { motion } from 'framer-motion';
import Image from 'next/image';
import { Sketch } from '@/lib/types';
import { useStore } from '@/lib/store';

interface SketchCardProps {
  sketch: Sketch;
  index?: number;
}

export default function SketchCard({ sketch, index = 0 }: SketchCardProps) {
  const { addToCart, openModal } = useStore();

  const handleViewDetails = (e: React.MouseEvent) => {
    e.stopPropagation();
    openModal(sketch);
  };

  const handleAddToCart = (e: React.MouseEvent) => {
    e.stopPropagation();
    addToCart(sketch);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{
        duration: 0.6,
        delay: index * 0.1,
        ease: "easeOut"
      }}
      whileHover={{
        y: -8,
        transition: { duration: 0.2 }
      }}
      className="bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 cursor-pointer group"
      onClick={handleViewDetails}
    >
      {/* Image Container */}
      <div className="relative h-80 bg-gradient-to-br from-purple-50 to-purple-100 overflow-hidden">
        {/* Placeholder with emoji for now - replace with actual images */}
        <div className="absolute inset-0 flex items-center justify-center">
          <motion.span
            className="text-6xl group-hover:scale-110 transition-transform duration-300"
            whileHover={{ rotate: [0, -10, 10, 0] }}
            transition={{ duration: 0.5 }}
          >
            {sketch.emoji}
          </motion.span>
        </div>

        {/* Overlay on hover */}
        <div className="absolute inset-0 bg-black bg-opacity-0 group-hover:bg-opacity-20 transition-all duration-300 flex items-center justify-center">
          <motion.button
            initial={{ opacity: 0, scale: 0.8 }}
            whileHover={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.2 }}
            className="bg-white text-purple-700 px-6 py-2 rounded-full font-semibold opacity-0 group-hover:opacity-100 transition-opacity duration-300"
            onClick={handleViewDetails}
          >
            Quick View
          </motion.button>
        </div>

        {/* Featured badge */}
        {sketch.featured && (
          <div className="absolute top-3 left-3 bg-purple-600 text-white px-3 py-1 rounded-full text-xs font-semibold">
            Featured
          </div>
        )}
      </div>

      {/* Content */}
      <div className="p-6">
        <div className="flex justify-between items-start mb-3">
          <h3 className="text-xl font-bold text-gray-900 group-hover:text-purple-700 transition-colors duration-300">
            {sketch.title}
          </h3>
          <span className="text-2xl font-bold text-purple-600">
            ${sketch.price}
          </span>
        </div>

        <p className="text-gray-600 mb-4 line-clamp-2">
          {sketch.description}
        </p>

        {/* Category badge */}
        <div className="flex justify-between items-center">
          <span className="inline-block bg-purple-100 text-purple-800 text-xs font-semibold px-3 py-1 rounded-full capitalize">
            {sketch.category}
          </span>

          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={handleAddToCart}
            className="bg-gradient-to-r from-purple-600 to-purple-700 text-white px-6 py-2 rounded-full font-semibold hover:from-purple-700 hover:to-purple-800 transition-all duration-300 shadow-md hover:shadow-lg"
          >
            Add to Cart
          </motion.button>
        </div>
      </div>
    </motion.div>
  );
}
