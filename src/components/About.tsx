'use client';

import { motion, useScroll, useTransform } from 'framer-motion';
import Link from 'next/link';
import { useRef } from 'react';

export default function About() {
  const sectionRef = useRef<HTMLElement>(null);

  const stats = [
    { label: 'Years Experience', value: '8+', description: 'Of artistic practice' },
    { label: 'Artworks Created', value: '200+', description: 'Original pieces' },
    { label: 'Happy Clients', value: '150+', description: 'Satisfied customers' },
    { label: 'Awards Won', value: '12', description: 'Industry recognition' }
  ];


  return (
    <section ref={sectionRef} className="py-32 bg-white overflow-hidden">
      <div className="max-w-screen-2xl mx-auto px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-20 items-center min-h-screen">
          {/* Left Side - Text Content */}
          <motion.div
            initial={{ opacity: 0, x: -100 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 1, ease: [0.25, 0.46, 0.45, 0.94] }}
            viewport={{ once: true }}
            className="space-y-8"
          >
            <div className="space-y-4">
              <motion.h2
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.2 }}
                viewport={{ once: true }}
                className="text-5xl lg:text-6xl font-thin text-gray-900 leading-tight"
              >
                The Artist
              </motion.h2>

              <div className="space-y-6 text-lg text-gray-600 leading-relaxed">
                <motion.p
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.8, delay: 0.1 }}
                  viewport={{ once: true }}
                >
                  Every stroke tells a story. Every line captures an emotion.
                  My journey as an artist began with curiosity and evolved through
                  relentless dedication to the craft of visual storytelling.
                </motion.p>

                <motion.p
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.8, delay: 0.3 }}
                  viewport={{ once: true }}
                >
                  Blending traditional sketching techniques with contemporary
                  digital methods, I create pieces that bridge the gap between
                  classical artistry and modern expression.
                </motion.p>

                <motion.p
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.8, delay: 0.5 }}
                  viewport={{ once: true }}
                >
                  Each artwork is not just a visual composition—it's a moment
                  frozen in time, a conversation between the artist and the viewer,
                  an invitation to see the world through a different lens.
                </motion.p>
              </div>
            </div>

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.6 }}
              viewport={{ once: true }}
              className="pt-8"
            >
              <Link
                href="/about"
                className="group inline-flex items-center px-8 py-4 bg-black text-white font-medium text-lg tracking-wide hover:bg-gray-900 transition-all duration-500"
              >
                <span>Discover My Story</span>
                <motion.span
                  className="ml-3"
                  initial={{ x: 0 }}
                  whileHover={{ x: 5 }}
                  transition={{ duration: 0.2 }}
                >
                  →
                </motion.span>
              </Link>
            </motion.div>
          </motion.div>

          {/* Right Side - Visual Elements */}
          <motion.div
            initial={{ opacity: 0, x: 100 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 1, ease: [0.25, 0.46, 0.45, 0.94] }}
            viewport={{ once: true }}
            className="relative"
          >
            {/* Main Portrait/Image Area */}
            <div className="relative">
              <motion.div
                initial={{ scale: 0.9, opacity: 0 }}
                whileInView={{ scale: 1, opacity: 1 }}
                transition={{ duration: 0.8, delay: 0.3 }}
                viewport={{ once: true }}
                className="aspect-square bg-gradient-to-br from-gray-100 to-gray-200 rounded-3xl overflow-hidden shadow-2xl"
              >
                <div className="w-full h-full flex items-center justify-center">
                  <span className="text-9xl">👨‍🎨</span>
                </div>
              </motion.div>

              {/* Floating Stats Cards */}
              <div className="grid grid-cols-2 gap-4 mt-8">
                {stats.map((stat, index) => (
                  <motion.div
                    key={stat.label}
                    initial={{ opacity: 0, y: 30, scale: 0.9 }}
                    whileInView={{ opacity: 1, y: 0, scale: 1 }}
                    transition={{
                      duration: 0.6,
                      delay: 0.5 + index * 0.1,
                      ease: [0.25, 0.46, 0.45, 0.94]
                    }}
                    viewport={{ once: true }}
                    className="bg-gray-50 rounded-2xl p-6 text-center hover:bg-gray-100 transition-colors duration-300"
                  >
                    <div className="text-3xl font-thin text-gray-900 mb-1">
                      {stat.value}
                    </div>
                    <div className="text-sm font-medium text-gray-600 mb-2 uppercase tracking-wide">
                      {stat.label}
                    </div>
                    <div className="text-xs text-gray-500">
                      {stat.description}
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>

            {/* Specialty Tags */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.8 }}
              viewport={{ once: true }}
              className="mt-8"
            >
              <h4 className="text-lg font-medium text-gray-900 mb-4">Specialties</h4>
              <div className="flex flex-wrap gap-3">
                {[
                  'Portraiture',
                  'Landscape',
                  'Abstract',
                  'Character Design',
                  'Digital Art',
                  'Traditional Media'
                ].map((skill, index) => (
                  <motion.span
                    key={skill}
                    initial={{ opacity: 0, scale: 0.8 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.4, delay: 1 + index * 0.1 }}
                    viewport={{ once: true }}
                    className="px-4 py-2 bg-gray-900 text-white text-sm font-medium rounded-full hover:bg-gray-800 transition-colors duration-300 cursor-default"
                  >
                    {skill}
                  </motion.span>
                ))}
              </div>
            </motion.div>

            {/* Decorative Elements */}
            <motion.div
              animate={{
                y: [0, -20, 0],
                rotate: [0, 5, 0]
              }}
              transition={{
                duration: 8,
                repeat: Infinity,
                ease: "easeInOut"
              }}
              className="absolute -top-6 -right-6 text-4xl opacity-20"
            >
              ✏️
            </motion.div>

            <motion.div
              animate={{
                y: [0, 15, 0],
                rotate: [0, -3, 0]
              }}
              transition={{
                duration: 10,
                repeat: Infinity,
                ease: "easeInOut",
                delay: 2
              }}
              className="absolute -bottom-4 -left-4 text-3xl opacity-20"
            >
              🎨
            </motion.div>
          </motion.div>
        </div>

        {/* Process Timeline */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="mt-32"
        >
          <h3 className="text-4xl font-thin text-center text-gray-900 mb-16">
            The Process
          </h3>

          <div className="grid md:grid-cols-4 gap-8">
            {[
              { step: '01', title: 'Concept', description: 'Every piece begins with an idea, a vision that demands to be expressed.' },
              { step: '02', title: 'Sketch', description: 'Initial drawings capture the essence, exploring composition and form.' },
              { step: '03', title: 'Refine', description: 'Layer upon layer, details emerge as the vision takes shape.' },
              { step: '04', title: 'Complete', description: 'The final piece stands as a testament to artistic dedication.' }
            ].map((item, index) => (
              <motion.div
                key={item.step}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.2 }}
                viewport={{ once: true }}
                className="text-center"
              >
                <div className="text-6xl font-thin text-gray-300 mb-4">{item.step}</div>
                <h4 className="text-xl font-medium text-gray-900 mb-2">{item.title}</h4>
                <p className="text-gray-600 leading-relaxed">{item.description}</p>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
