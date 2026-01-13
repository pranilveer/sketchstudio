'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';

export default function About() {
  const stats = [
    { label: 'Years Experience', value: '8+' },
    { label: 'Artworks Created', value: '200+' },
    { label: 'Happy Clients', value: '150+' },
    { label: 'Awards Won', value: '12' }
  ];

  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Content */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl font-bold text-gray-900 mb-6">
              About the Artist
            </h2>

            <div className="space-y-4 text-lg text-gray-600 leading-relaxed">
              <p>
                Welcome to my creative space! As both a sketch artist and software developer,
                I bring a unique perspective to my artwork. Each piece is carefully crafted
                to capture moments, emotions, and stories through the timeless medium of sketching.
              </p>

              <p>
                My work spans various styles from realistic portraits to abstract expressions,
                all created with attention to detail and artistic integrity. Every sketch
                tells a story and connects with viewers on an emotional level.
              </p>

              <p>
                When I'm not creating art, you'll find me coding innovative solutions or exploring
                the intersection of technology and creativity. This blend of technical precision
                and artistic vision defines my approach to both my artwork and my development work.
              </p>
            </div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              viewport={{ once: true }}
              className="mt-8"
            >
              <Link
                href="/about"
                className="inline-flex items-center px-6 py-3 bg-gradient-to-r from-purple-600 to-purple-700 text-white font-semibold rounded-full hover:from-purple-700 hover:to-purple-800 transition-all duration-300 shadow-lg hover:shadow-xl"
              >
                Learn More About Me
                <span className="ml-2">→</span>
              </Link>
            </motion.div>
          </motion.div>

          {/* Visual Element */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="relative"
          >
            {/* Artist Profile Card */}
            <div className="bg-gradient-to-br from-purple-50 to-purple-100 rounded-2xl p-8 shadow-lg">
              <div className="text-center mb-6">
                <div className="w-24 h-24 bg-gradient-to-br from-purple-600 to-purple-800 rounded-full mx-auto mb-4 flex items-center justify-center text-4xl">
                  👨‍🎨
                </div>
                <h3 className="text-2xl font-bold text-gray-900">Alex Johnson</h3>
                <p className="text-purple-600 font-semibold">Sketch Artist & Developer</p>
              </div>

              {/* Stats Grid */}
              <div className="grid grid-cols-2 gap-4">
                {stats.map((stat, index) => (
                  <motion.div
                    key={stat.label}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: index * 0.1 }}
                    viewport={{ once: true }}
                    className="text-center p-4 bg-white rounded-xl shadow-sm"
                  >
                    <div className="text-2xl font-bold text-purple-600">
                      {stat.value}
                    </div>
                    <div className="text-sm text-gray-600">
                      {stat.label}
                    </div>
                  </motion.div>
                ))}
              </div>

              {/* Skills */}
              <div className="mt-6">
                <h4 className="font-semibold text-gray-900 mb-3">Specialties</h4>
                <div className="flex flex-wrap gap-2">
                  {['Portrait', 'Landscape', 'Abstract', 'Character Design', 'Digital Art'].map((skill) => (
                    <span
                      key={skill}
                      className="px-3 py-1 bg-purple-200 text-purple-800 text-sm rounded-full"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            {/* Floating Elements */}
            <motion.div
              animate={{
                y: [0, -10, 0],
                rotate: [0, 5, 0]
              }}
              transition={{
                duration: 4,
                repeat: Infinity,
                ease: "easeInOut"
              }}
              className="absolute -top-4 -right-4 text-4xl"
            >
              🎨
            </motion.div>

            <motion.div
              animate={{
                y: [0, 10, 0],
                rotate: [0, -5, 0]
              }}
              transition={{
                duration: 5,
                repeat: Infinity,
                ease: "easeInOut",
                delay: 1
              }}
              className="absolute -bottom-4 -left-4 text-3xl"
            >
              ✏️
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
