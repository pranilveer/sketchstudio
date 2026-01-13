'use client';

import { motion, useScroll, useTransform } from 'framer-motion';
import Link from 'next/link';
import { useEffect, useRef } from 'react';

export default function Hero() {
  const containerRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"]
  });

  const y = useTransform(scrollYProgress, [0, 1], ["0%", "0%"]);
  const opacity = useTransform(scrollYProgress, [0, 0.5], [1, 0.8]);

  // Safety check to prevent transform issues
  const safeY = y || "0%";
  const safeOpacity = opacity || 1;

  // Text animation variants
  const titleVariants = {
    hidden: {
      opacity: 0,
      y: 100,
      scale: 0.8
    },
    visible: {
      opacity: 1,
      y: 0,
      scale: 1,
      transition: {
        duration: 1.2
      }
    }
  };

  const subtitleVariants = {
    hidden: {
      opacity: 0,
      y: 50
    },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 1,
        delay: 0.3
      }
    }
  };

  const buttonVariants = {
    hidden: {
      opacity: 0,
      y: 30
    },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.8,
        delay: 0.6
      }
    }
  };

  return (
    <motion.section
      ref={containerRef}
      className="relative min-h-screen flex items-center justify-center overflow-hidden bg-black"
      style={{ y: safeY }}
    >
      {/* Background Image/Video Placeholder */}
      <div className="absolute inset-0 bg-gradient-to-br from-gray-900 via-black to-gray-800">
        {/* You can replace this with actual background image/video */}
        <div className="absolute inset-0 bg-black/30"></div>
      </div>

      {/* Content */}
      <motion.div
        className="relative z-10 text-center px-6 max-w-6xl mx-auto"
        style={{ opacity: safeOpacity }}
      >
        {/* Main Title */}
        <motion.div
          variants={titleVariants}
          initial="hidden"
          animate="visible"
          className="mb-8"
        >
          <h1 className="text-6xl md:text-8xl lg:text-9xl xl:text-[12rem] font-thin text-white leading-none tracking-tight">
            SKETCH
          </h1>
          <h1 className="text-6xl md:text-8xl lg:text-9xl xl:text-[12rem] font-thin text-white leading-none tracking-tight -mt-4 md:-mt-8">
            STUDIO
          </h1>
        </motion.div>

        {/* Subtitle */}
        <motion.p
          variants={subtitleVariants}
          initial="hidden"
          animate="visible"
          className="text-lg md:text-xl lg:text-2xl text-gray-300 max-w-2xl mx-auto leading-relaxed font-light mb-12"
        >
          Framing the future of artistic expression through
          <span className="text-white font-normal"> meticulous craftsmanship </span>
          and creative vision
        </motion.p>

        {/* CTA Buttons */}
        <motion.div
          variants={buttonVariants}
          initial="hidden"
          animate="visible"
          className="flex flex-col sm:flex-row gap-6 justify-center items-center"
        >
          <Link
            href="/gallery"
            className="group relative px-8 py-4 bg-white text-black font-medium text-lg tracking-wide uppercase hover:bg-gray-100 transition-all duration-500"
          >
            <span className="relative z-10">Explore Gallery</span>
            <div className="absolute inset-0 bg-white transform scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-left"></div>
          </Link>

          <Link
            href="/about"
            className="group relative px-8 py-4 border border-white text-white font-medium text-lg tracking-wide uppercase hover:bg-white hover:text-black transition-all duration-500"
          >
            Discover Story
          </Link>
        </motion.div>
      </motion.div>

      {/* Scroll Indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5, duration: 1 }}
        className="absolute bottom-8 left-1/2 transform -translate-x-1/2"
      >
        <motion.div
          animate={{ y: [0, 10, 0] }}
          transition={{
            duration: 2,
            repeat: Infinity,
            ease: "easeInOut"
          }}
          className="w-6 h-10 border-2 border-white rounded-full flex justify-center"
        >
          <motion.div
            animate={{ y: [0, 12, 0] }}
            transition={{
              duration: 2,
              repeat: Infinity,
              ease: "easeInOut"
            }}
            className="w-1 h-3 bg-white rounded-full mt-2"
          ></motion.div>
        </motion.div>
        <p className="text-white text-sm mt-4 tracking-widest uppercase">Scroll</p>
      </motion.div>

      {/* Floating Art Elements */}
      <motion.div
        animate={{
          y: [0, -30, 0],
          rotate: [0, 2, 0]
        }}
        transition={{
          duration: 8,
          repeat: Infinity,
          ease: "easeInOut"
        }}
        className="absolute top-20 left-10 text-6xl opacity-10"
      >
        ✏️
      </motion.div>

      <motion.div
        animate={{
          y: [0, 20, 0],
          rotate: [0, -3, 0]
        }}
        transition={{
          duration: 10,
          repeat: Infinity,
          ease: "easeInOut",
          delay: 2
        }}
        className="absolute bottom-32 right-16 text-5xl opacity-10"
      >
        🎨
      </motion.div>

      <motion.div
        animate={{
          y: [0, -20, 0],
          x: [0, 15, 0]
        }}
        transition={{
          duration: 12,
          repeat: Infinity,
          ease: "easeInOut",
          delay: 4
        }}
        className="absolute top-1/3 right-20 text-4xl opacity-10"
      >
        🖌️
      </motion.div>
    </motion.section>
  );
}
