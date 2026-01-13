'use client';

import { motion, useMotionValue, useTransform } from 'framer-motion';
import Image from 'next/image';
import { Sketch } from '@/lib/types';
import { useStore } from '@/lib/store';

interface SketchCardProps {
  sketch: Sketch;
  index?: number;
}

export default function SketchCard({ sketch, index = 0 }: SketchCardProps) {
  const { addToCart, openModal } = useStore();
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const rotateX = useTransform(mouseY, [-300, 300], [15, -15]);
  const rotateY = useTransform(mouseX, [-300, 300], [-15, 15]);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;

    mouseX.set(e.clientX - centerX);
    mouseY.set(e.clientY - centerY);
  };

  const handleMouseLeave = () => {
    mouseX.set(0);
    mouseY.set(0);
  };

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
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{
        duration: 0.8,
        delay: index * 0.15,
        ease: [0.25, 0.46, 0.45, 0.94]
      }}
      whileHover={{ y: -12 }}
      className="group cursor-pointer"
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      onClick={handleViewDetails}
      style={{
        rotateX,
        rotateY,
        transformStyle: "preserve-3d",
      }}
    >
      <div className="bg-white rounded-3xl overflow-hidden shadow-xl hover:shadow-2xl transition-all duration-500 border border-gray-100">
        {/* Image Container */}
        <div className="relative aspect-[4/5] bg-gradient-to-br from-gray-50 to-gray-100 overflow-hidden">
          {/* Placeholder with emoji for now - replace with actual images */}
          <div className="absolute inset-0 flex items-center justify-center">
            <motion.span
              className="text-7xl transition-all duration-500 group-hover:scale-110 group-hover:rotate-6"
              style={{ transform: "translateZ(20px)" }}
            >
              {sketch.emoji}
            </motion.span>
          </div>

          {/* Overlay on hover */}
          <motion.div
            initial={{ opacity: 0 }}
            whileHover={{ opacity: 1 }}
            transition={{ duration: 0.3 }}
            className="absolute inset-0 bg-black/60 flex items-center justify-center"
            style={{ transform: "translateZ(10px)" }}
          >
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={handleViewDetails}
              className="bg-white text-black px-6 py-3 rounded-full font-medium tracking-wide uppercase text-sm hover:bg-gray-100 transition-colors duration-300"
            >
              View Details
            </motion.button>
          </motion.div>

          {/* Featured badge */}
          {sketch.featured && (
            <div className="absolute top-4 left-4 bg-black text-white px-4 py-2 rounded-full text-xs font-medium tracking-wide uppercase z-10">
              Featured
            </div>
          )}

          {/* Price overlay */}
          <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-sm text-black px-4 py-2 rounded-full text-sm font-semibold">
            ${sketch.price}
          </div>
        </div>

        {/* Content */}
        <div className="p-8">
          <div className="mb-4">
            <h3 className="text-xl font-medium text-gray-900 mb-2 group-hover:text-black transition-colors duration-300 leading-tight">
              {sketch.title}
            </h3>
            <p className="text-gray-600 text-sm leading-relaxed line-clamp-3">
              {sketch.description}
            </p>
          </div>

          {/* Category and CTA */}
          <div className="flex justify-between items-center">
            <span className="inline-block bg-gray-100 text-gray-800 text-xs font-medium px-4 py-2 rounded-full uppercase tracking-wide">
              {sketch.category}
            </span>

            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={handleAddToCart}
              className="bg-black text-white px-6 py-3 rounded-full font-medium text-sm tracking-wide uppercase hover:bg-gray-800 transition-colors duration-300"
            >
              Add to Cart
            </motion.button>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
