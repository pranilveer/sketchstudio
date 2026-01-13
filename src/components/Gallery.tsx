'use client';

import { useState, useMemo, useRef, useEffect } from 'react';
import { motion, AnimatePresence, useScroll, useTransform } from 'framer-motion';
import SketchCard from './SketchCard';
import SkeletonCard from './SkeletonCard';
import { useStore } from '@/lib/store';
import { categories } from '@/lib/data';
import { SketchCategory } from '@/lib/types';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export default function Gallery() {
  const { filteredSketches, filters, setCategoryFilter, setSearchQuery } = useStore();
  const [searchInput, setSearchInput] = useState(filters.searchQuery);
  const [isLoading, setIsLoading] = useState(true);
  const [viewMode, setViewMode] = useState<'grid' | 'horizontal'>('grid');

  const horizontalRef = useRef<HTMLDivElement>(null);
  const sectionRef = useRef<HTMLElement>(null);

  const sketches = useMemo(() => {
    const filtered = filteredSketches();
    // Simulate loading delay for better UX demonstration
    setTimeout(() => setIsLoading(false), 1000);
    return filtered;
  }, [filters]);

  // GSAP ScrollTrigger setup for horizontal scroll
  useEffect(() => {
    let animation: gsap.core.Tween | null = null;

    // Cleanup function
    const cleanup = () => {
      try {
        // Kill all ScrollTriggers
        ScrollTrigger.getAll().forEach(trigger => {
          try {
            trigger.kill();
          } catch (e) {
            // Ignore errors during cleanup
          }
        });

        // Kill animation timeline
        if (animation) {
          animation.kill();
          animation = null;
        }

        // Reset any GSAP transforms
        const sections = document.querySelectorAll('.horizontal-section');
        sections.forEach(section => {
          gsap.set(section, { clearProps: 'all' });
        });
      } catch (error) {
        console.warn('GSAP cleanup failed:', error);
      }
    };

    // Only setup animation if we're in horizontal mode and have content
    if (viewMode === 'horizontal' && horizontalRef.current && sketches.length > 0) {
      try {
        // Clean up first
        cleanup();

        // Wait for DOM to be ready
        setTimeout(() => {
          if (horizontalRef.current && viewMode === 'horizontal') {
            const container = horizontalRef.current;
            const sections = gsap.utils.toArray('.horizontal-section');

            if (sections.length > 1 && typeof window !== 'undefined') {
              // Calculate the total width needed for horizontal scroll
              const totalWidth = sections.length * window.innerWidth;

              animation = gsap.to(sections, {
                x: () => -(totalWidth - window.innerWidth),
                ease: 'none',
                scrollTrigger: {
                  trigger: container,
                  pin: true,
                  scrub: 1,
                  snap: 1 / (sections.length - 1),
                  start: 'top top',
                  end: () => `+=${totalWidth}`,
                  onUpdate: (self) => {
                    // Update progress indicator
                    if (typeof window !== 'undefined') {
                      const progress = Math.round(self.progress * (sections.length - 1));
                      const indicators = document.querySelectorAll('.progress-indicator');
                      indicators.forEach((indicator, index) => {
                        if (index === progress) {
                          indicator.classList.add('bg-white');
                          indicator.classList.remove('bg-gray-600');
                        } else {
                          indicator.classList.remove('bg-white');
                          indicator.classList.add('bg-gray-600');
                        }
                      });
                    }
                  }
                }
              });
            }
          }
        }, 100);
      } catch (error) {
        console.warn('GSAP animation setup failed:', error);
      }
    } else {
      // If not in horizontal mode, clean up
      cleanup();
    }

    // Cleanup on unmount or dependency change
    return cleanup;
  }, [viewMode, sketches]);

  // Additional cleanup when view mode changes
  useEffect(() => {
    if (viewMode === 'grid') {
      // Force cleanup of all GSAP instances when switching to grid
      try {
        ScrollTrigger.getAll().forEach(trigger => {
          try {
            trigger.kill();
          } catch (e) {
            // Ignore errors
          }
        });

        // Clear any transforms
        const sections = document.querySelectorAll('.horizontal-section');
        sections.forEach(section => {
          try {
            gsap.set(section, { clearProps: 'all' });
          } catch (e) {
            // Ignore errors
          }
        });
      } catch (error) {
        console.warn('View mode cleanup failed:', error);
      }
    }
  }, [viewMode]);

  const handleCategoryChange = (category: SketchCategory) => {
    setCategoryFilter(category);
  };

  const handleSearchChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    setSearchInput(value);
    setSearchQuery(value);
  };

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  return (
    <section ref={sectionRef} className="py-20 bg-black text-white overflow-hidden">
      <div className="max-w-screen-2xl mx-auto px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-5xl md:text-6xl lg:text-7xl font-thin text-white mb-6 leading-none">
            THE COLLECTION
          </h2>
          <p className="text-xl text-gray-400 max-w-3xl mx-auto leading-relaxed">
            A curated selection of original sketches, each representing a unique moment
            of creative expression and artistic precision
          </p>
        </motion.div>

        {/* View Mode Toggle */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          viewport={{ once: true }}
          className="flex justify-center mb-12"
        >
          <div className="flex bg-gray-900 rounded-full p-1">
            <button
              onClick={() => setViewMode('grid')}
              className={`px-6 py-3 rounded-full font-medium transition-all duration-300 ${
                viewMode === 'grid'
                  ? 'bg-white text-black shadow-lg'
                  : 'text-gray-400 hover:text-white'
              }`}
            >
              Grid View
            </button>
            <button
              onClick={() => setViewMode('horizontal')}
              className={`px-6 py-3 rounded-full font-medium transition-all duration-300 ${
                viewMode === 'horizontal'
                  ? 'bg-white text-black shadow-lg'
                  : 'text-gray-400 hover:text-white'
              }`}
            >
              Horizontal Scroll
            </button>
          </div>
        </motion.div>

        {/* Search and Filters */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          viewport={{ once: true }}
          className="mb-16"
        >
          {/* Search Bar */}
          <div className="max-w-lg mx-auto mb-8">
            <div className="relative">
              <input
                type="text"
                placeholder="Search the collection..."
                value={searchInput}
                onChange={handleSearchChange}
                className="w-full px-6 py-4 pl-14 bg-gray-900 border border-gray-800 rounded-full text-white placeholder-gray-500 focus:ring-2 focus:ring-white focus:border-transparent outline-none transition-all duration-300"
              />
              <div className="absolute inset-y-0 left-0 pl-6 flex items-center pointer-events-none">
                <span className="text-gray-500 text-lg">🔍</span>
              </div>
            </div>
          </div>

          {/* Category Filters */}
          <div className="flex flex-wrap justify-center gap-4">
            {categories.map((category, index) => (
              <motion.button
                key={category.value}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.4 + index * 0.1 }}
                viewport={{ once: true }}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => handleCategoryChange(category.value)}
                className={`px-8 py-3 rounded-full font-medium transition-all duration-300 ${
                  filters.category === category.value
                    ? 'bg-white text-black shadow-lg'
                    : 'bg-gray-900 text-gray-400 border border-gray-800 hover:border-white hover:text-white'
                }`}
              >
                {category.label}
                <span className="ml-3 text-sm opacity-60">
                  ({category.count})
                </span>
              </motion.button>
            ))}
          </div>
        </motion.div>

        {/* Gallery Content */}
        <AnimatePresence mode="wait" initial={false}>
          {viewMode === 'grid' ? (
            <motion.div
              key={`grid-${filters.category}-${filters.searchQuery}-${isLoading}`}
              variants={containerVariants}
              initial="hidden"
              animate="visible"
              exit="hidden"
              className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
            >
              {isLoading ? (
                // Show skeleton cards while loading
                Array.from({ length: 6 }, (_, index) => (
                  <div key={`skeleton-${index}`} className="aspect-[4/5] bg-gray-900 rounded-2xl animate-pulse" />
                ))
              ) : sketches.length > 0 ? (
                sketches.map((sketch, index) => (
                  <motion.div
                    key={sketch.id}
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: index * 0.1 }}
                  >
                    <SketchCard sketch={sketch} index={index} />
                  </motion.div>
                ))
              ) : (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="col-span-full text-center py-20"
                >
                  <div className="text-6xl mb-6">🎨</div>
                  <h3 className="text-2xl font-light text-white mb-4">
                    No artworks found
                  </h3>
                  <p className="text-gray-400 max-w-md mx-auto">
                    Try adjusting your search terms or explore different categories
                  </p>
                </motion.div>
              )}
            </motion.div>
          ) : (
            /* Horizontal Scroll Gallery */
            <motion.div
              key={`horizontal-${filters.category}-${filters.searchQuery}`}
              ref={horizontalRef}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="relative overflow-hidden"
              style={{ height: '80vh' }}
            >
              {/* Progress Indicator */}
              <div className="absolute top-4 left-1/2 transform -translate-x-1/2 z-10">
                <div className="flex space-x-2">
                  {sketches.map((_, index) => (
                    <div
                      key={index}
                      className="progress-indicator w-2 h-2 bg-gray-600 rounded-full transition-colors duration-300"
                    />
                  ))}
                </div>
              </div>

              {/* Navigation Arrows */}
              <button
                className="absolute left-4 top-1/2 transform -translate-y-1/2 z-10 w-12 h-12 bg-black/50 hover:bg-black/70 text-white rounded-full flex items-center justify-center transition-all duration-300 backdrop-blur-sm"
                onClick={() => {
                  // Scroll to previous section
                  if (typeof window !== 'undefined') {
                    const currentScroll = window.scrollY;
                    const sectionHeight = window.innerHeight * 0.8;
                    window.scrollTo({
                      top: Math.max(0, currentScroll - sectionHeight),
                      behavior: 'smooth'
                    });
                  }
                }}
              >
                ←
              </button>

              <button
                className="absolute right-4 top-1/2 transform -translate-y-1/2 z-10 w-12 h-12 bg-black/50 hover:bg-black/70 text-white rounded-full flex items-center justify-center transition-all duration-300 backdrop-blur-sm"
                onClick={() => {
                  // Scroll to next section
                  if (typeof window !== 'undefined') {
                    const currentScroll = window.scrollY;
                    const sectionHeight = window.innerHeight * 0.8;
                    window.scrollTo({
                      top: currentScroll + sectionHeight,
                      behavior: 'smooth'
                    });
                  }
                }}
              >
                →
              </button>

              <div
                className="flex"
                style={{
                  width: `${sketches.length * 100}vw`,
                  height: '100%'
                }}
              >
                {sketches.map((sketch, index) => (
                  <div
                    key={sketch.id}
                    className="horizontal-section flex-shrink-0 w-screen h-full flex items-center justify-center px-8 py-16"
                    style={{ height: '80vh' }}
                  >
                    <motion.div
                      initial={{ opacity: 0, scale: 0.9, y: 50 }}
                      whileInView={{ opacity: 1, scale: 1, y: 0 }}
                      transition={{ duration: 0.8, delay: 0.2 }}
                      viewport={{ once: true }}
                      className="max-w-4xl w-full text-center"
                    >
                      {/* Image Container */}
                      <motion.div
                        className="relative mb-12"
                        initial={{ opacity: 0, scale: 0.8 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 0.6, delay: 0.4 }}
                        viewport={{ once: true }}
                      >
                        <div className="aspect-[4/5] bg-gradient-to-br from-gray-800 to-gray-900 rounded-3xl overflow-hidden shadow-2xl border border-gray-700">
                          <div className="w-full h-full flex items-center justify-center relative">
                            <span className="text-9xl filter drop-shadow-lg">{sketch.emoji}</span>

                            {/* Overlay gradient */}
                            <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent rounded-3xl"></div>

                            {/* Price badge */}
                            <div className="absolute top-6 right-6 bg-black/80 backdrop-blur-sm text-white px-4 py-2 rounded-full font-medium">
                              ${sketch.price}
                            </div>
                          </div>
                        </div>
                      </motion.div>

                      {/* Content */}
                      <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6, delay: 0.6 }}
                        viewport={{ once: true }}
                      >
                        <h3 className="text-5xl font-thin text-white mb-6 leading-tight">{sketch.title}</h3>
                        <p className="text-xl text-gray-300 mb-8 max-w-2xl mx-auto leading-relaxed">{sketch.description}</p>

                        {/* Category badge */}
                        <div className="inline-block bg-gray-800 text-gray-200 px-6 py-2 rounded-full text-sm font-medium mb-8 capitalize">
                          {sketch.category}
                        </div>

                        {/* Action buttons */}
                        <div className="flex justify-center space-x-6">
                          <motion.button
                            whileHover={{ scale: 1.05 }}
                            whileTap={{ scale: 0.95 }}
                            onClick={() => {/* Handle view details */}}
                            className="px-8 py-4 bg-white text-black rounded-full font-medium hover:bg-gray-100 transition-all duration-300 shadow-lg"
                          >
                            View Details
                          </motion.button>

                          <motion.button
                            whileHover={{ scale: 1.05 }}
                            whileTap={{ scale: 0.95 }}
                            onClick={() => {/* Handle add to cart */}}
                            className="px-8 py-4 border-2 border-white text-white rounded-full font-medium hover:bg-white hover:text-black transition-all duration-300"
                          >
                            Add to Cart
                          </motion.button>
                        </div>

                        {/* Section indicator */}
                        <div className="mt-12 text-gray-500">
                          {index + 1} of {sketches.length}
                        </div>
                      </motion.div>
                    </motion.div>
                  </div>
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Load More Section */}
        {sketches.length > 0 && sketches.length >= 12 && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-center mt-20"
          >
            <button className="px-12 py-4 bg-transparent border border-white text-white font-light text-lg tracking-widest uppercase hover:bg-white hover:text-black transition-all duration-500 rounded-full">
              Load More Artworks
            </button>
          </motion.div>
        )}
      </div>
    </section>
  );
}

