'use client';

import { motion } from 'framer-motion';

interface SkeletonCardProps {
  index?: number;
}

export default function SkeletonCard({ index = 0 }: SkeletonCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{
        duration: 0.6,
        delay: index * 0.1,
        ease: "easeOut"
      }}
      className="bg-white rounded-2xl overflow-hidden shadow-lg"
    >
      {/* Image Skeleton */}
      <div className="h-80 bg-gradient-to-br from-gray-200 to-gray-300 animate-pulse">
        <div className="h-full flex items-center justify-center">
          <div className="w-16 h-16 bg-gray-400 rounded-full animate-pulse"></div>
        </div>
      </div>

      {/* Content Skeleton */}
      <div className="p-6">
        <div className="flex justify-between items-start mb-3">
          <div className="h-6 bg-gray-300 rounded animate-pulse flex-1 mr-4"></div>
          <div className="h-8 w-16 bg-gray-300 rounded animate-pulse"></div>
        </div>

        <div className="space-y-2 mb-4">
          <div className="h-4 bg-gray-300 rounded animate-pulse"></div>
          <div className="h-4 bg-gray-300 rounded animate-pulse w-3/4"></div>
        </div>

        <div className="flex justify-between items-center">
          <div className="h-6 w-20 bg-gray-300 rounded-full animate-pulse"></div>
          <div className="h-10 w-24 bg-gray-300 rounded-full animate-pulse"></div>
        </div>
      </div>
    </motion.div>
  );
}
