'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { motion, AnimatePresence, useScroll, useTransform } from 'framer-motion';
import { navLinks } from '@/lib/data';
import { useStore } from '@/lib/store';

export default function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [isOnDarkBg, setIsOnDarkBg] = useState(true);
  const { cart } = useStore();

  const { scrollY } = useScroll();

  useEffect(() => {
    const unsubscribe = scrollY.onChange((value) => {
      setIsScrolled(value > 50);

      // Detect if we're on dark background sections
      // Hero section (top ~100vh) is dark
      // Gallery section (~100vh to ~200vh) is dark
      // About section (after ~200vh) is light
      if (typeof window !== 'undefined') {
        const windowHeight = window.innerHeight;
        const heroEnd = windowHeight; // End of hero
        const galleryEnd = windowHeight * 2; // End of gallery

        if (value < heroEnd) {
          setIsOnDarkBg(true); // Hero section - dark
        } else if (value < galleryEnd) {
          setIsOnDarkBg(true); // Gallery section - dark
        } else {
          setIsOnDarkBg(false); // About and below - light
        }
      }
    });
    return unsubscribe;
  }, [scrollY]);

  const toggleMenu = () => setIsMenuOpen(!isMenuOpen);

  const menuVariants = {
    closed: {
      opacity: 0,
      y: -20,
      transition: {
        duration: 0.3,
        ease: [0.25, 0.46, 0.45, 0.94]
      }
    },
    open: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.3,
        ease: [0.25, 0.46, 0.45, 0.94]
      }
    }
  };

  const mobileMenuVariants = {
    closed: {
      opacity: 0,
      scale: 0.95,
      transition: {
        duration: 0.2
      }
    },
    open: {
      opacity: 1,
      scale: 1,
      transition: {
        duration: 0.2
      }
    }
  };

  return (
    <>
      <motion.nav
        animate={{
          backgroundColor: isScrolled ? (isOnDarkBg ? 'rgba(0, 0, 0, 0.8)' : 'rgba(255, 255, 255, 0.95)') : 'transparent',
          backdropFilter: isScrolled ? 'blur(10px)' : 'none',
          borderBottom: isScrolled ? (isOnDarkBg ? '1px solid rgba(255, 255, 255, 0.1)' : '1px solid rgba(0, 0, 0, 0.1)') : 'none'
        }}
        transition={{ duration: 0.3, ease: "easeInOut" }}
        className="fixed top-0 left-0 right-0 z-50"
      >
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="flex justify-between items-center h-20">
            {/* Logo */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
            >
              <Link href="/" className="flex items-center space-x-3">
                <motion.span
                  className={`text-2xl transition-colors duration-300 ${isOnDarkBg ? 'text-white' : 'text-black'}`}
                  whileHover={{ rotate: 15, scale: 1.1 }}
                  transition={{ duration: 0.2 }}
                >
                  ✏️
                </motion.span>
                <div className={`font-light text-xl tracking-widest transition-colors duration-300 ${isOnDarkBg ? 'text-white' : 'text-black'}`}>
                  SKETCH STUDIO
                </div>
              </Link>
            </motion.div>

            {/* Desktop Navigation */}
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="hidden lg:flex items-center space-x-12"
            >
              {navLinks.map((link, index) => (
                <motion.div
                  key={link.href}
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: 0.4 + index * 0.1 }}
                >
                  <Link
                    href={link.href}
                    className={`transition-colors duration-300 font-light tracking-wide text-sm uppercase relative group ${
                      isOnDarkBg
                        ? 'text-white/80 hover:text-white'
                        : 'text-black/80 hover:text-black'
                    }`}
                  >
                    {link.label}
                    <span className={`absolute -bottom-1 left-0 w-0 h-px transition-all duration-300 ${
                      isOnDarkBg ? 'bg-white' : 'bg-black'
                    } group-hover:w-full`}></span>
                  </Link>
                </motion.div>
              ))}
            </motion.div>

            {/* Cart and Mobile Menu */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.6 }}
              className="flex items-center space-x-6"
            >
              {/* Cart Icon */}
              <Link
                href="/cart"
                className={`relative p-2 rounded-full transition-colors duration-300 ${
                  isOnDarkBg ? 'hover:bg-white/10' : 'hover:bg-black/10'
                }`}
              >
                <span className={`text-lg transition-colors duration-300 ${
                  isOnDarkBg ? 'text-white/80 hover:text-white' : 'text-black/80 hover:text-black'
                }`}>
                  🛒
                </span>
                {cart.totalItems > 0 && (
                  <span className={`absolute -top-1 -right-1 text-xs rounded-full h-5 w-5 flex items-center justify-center font-medium transition-colors duration-300 ${
                    isOnDarkBg ? 'bg-white text-black' : 'bg-black text-white'
                  }`}>
                    {cart.totalItems}
                  </span>
                )}
              </Link>

              {/* Mobile Menu Button */}
              <button
                onClick={toggleMenu}
                className={`lg:hidden p-2 rounded-full transition-colors duration-300 ${
                  isOnDarkBg ? 'hover:bg-white/10' : 'hover:bg-black/10'
                }`}
                aria-label="Toggle menu"
              >
                <div className="w-6 flex flex-col justify-center space-y-1">
                  <motion.span
                    animate={isMenuOpen ? { rotate: 45, y: 8 } : { rotate: 0, y: 0 }}
                    className={`block h-0.5 w-6 transform transition duration-300 ${
                      isOnDarkBg ? 'bg-white' : 'bg-black'
                    }`}
                  ></motion.span>
                  <motion.span
                    animate={isMenuOpen ? { opacity: 0 } : { opacity: 1 }}
                    className={`block h-0.5 w-6 transition duration-300 ${
                      isOnDarkBg ? 'bg-white' : 'bg-black'
                    }`}
                  ></motion.span>
                  <motion.span
                    animate={isMenuOpen ? { rotate: -45, y: -8 } : { rotate: 0, y: 0 }}
                    className={`block h-0.5 w-6 transform transition duration-300 ${
                      isOnDarkBg ? 'bg-white' : 'bg-black'
                    }`}
                  ></motion.span>
                </div>
              </button>
            </motion.div>
          </div>
        </div>
      </motion.nav>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {isMenuOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-40 bg-black/95 backdrop-blur-xl lg:hidden"
            onClick={() => setIsMenuOpen(false)}
          >
            <motion.div
              variants={mobileMenuVariants}
              initial="closed"
              animate="open"
              exit="closed"
              className="flex flex-col items-center justify-center h-full space-y-8"
            >
              {navLinks.map((link, index) => (
                <motion.div
                  key={link.href}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.3, delay: index * 0.1 }}
                >
                  <Link
                    href={link.href}
                    onClick={() => setIsMenuOpen(false)}
                    className="text-white text-2xl font-light tracking-widest uppercase hover:text-gray-300 transition-colors duration-300"
                  >
                    {link.label}
                  </Link>
                </motion.div>
              ))}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
