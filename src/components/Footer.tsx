'use client';

import Link from 'next/link';
import { motion, useScroll, useTransform } from 'framer-motion';
import { socialLinks, navLinks } from '@/lib/data';

export default function Footer() {
  const { scrollYProgress } = useScroll();
  const y = useTransform(scrollYProgress, [0, 1], ["0%", "30%"]);

  // Safety check to prevent transform issues
  const safeY = y || "0%";

  return (
    <footer className="bg-black text-white relative overflow-hidden">
      {/* Background Elements */}
      <div className="absolute inset-0 opacity-5">
        <motion.div
          style={{ y: safeY }}
          className="absolute inset-0 bg-gradient-to-t from-gray-900 to-transparent"
        />
      </div>

      <div className="relative max-w-screen-2xl mx-auto px-6 lg:px-8 py-20">
        <div className="grid lg:grid-cols-4 gap-12 mb-16">
          {/* Brand Section */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="lg:col-span-2"
          >
            <div className="flex items-center space-x-4 mb-6">
              <span className="text-3xl">✏️</span>
              <div>
                <div className="text-2xl font-thin tracking-widest">SKETCH STUDIO</div>
                <div className="text-sm text-gray-400 font-light">Luxury Art Portfolio</div>
              </div>
            </div>
            <p className="text-gray-400 mb-8 max-w-lg leading-relaxed text-lg">
              Crafting exceptional original sketches that transcend conventional art.
              Each piece represents a unique moment of creative expression and artistic precision.
            </p>

            {/* Newsletter Signup */}
            <div className="space-y-4">
              <h4 className="font-medium text-lg">Stay Connected</h4>
              <div className="flex max-w-md">
                <input
                  type="email"
                  placeholder="Enter your email address"
                  className="flex-1 px-6 py-4 bg-gray-900 border border-gray-800 rounded-l-xl focus:ring-2 focus:ring-white focus:border-transparent outline-none text-white placeholder-gray-500 font-light"
                />
                <button className="px-8 py-4 bg-white text-black rounded-r-xl font-medium hover:bg-gray-100 transition-colors duration-300">
                  Join
                </button>
              </div>
            </div>
          </motion.div>

          {/* Navigation */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            viewport={{ once: true }}
          >
            <h4 className="font-medium text-lg mb-6">Explore</h4>
            <ul className="space-y-4">
              {navLinks.map((link, index) => (
                <motion.li
                  key={link.href}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.6, delay: 0.3 + index * 0.1 }}
                  viewport={{ once: true }}
                >
                  <Link
                    href={link.href}
                    className="text-gray-400 hover:text-white transition-colors duration-300 font-light text-lg"
                  >
                    {link.label}
                  </Link>
                </motion.li>
              ))}
            </ul>
          </motion.div>

          {/* Contact & Social */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            viewport={{ once: true }}
          >
            <h4 className="font-medium text-lg mb-6">Connect</h4>

            {/* Contact Info */}
            <div className="space-y-4 mb-8">
              <div className="flex items-center space-x-4">
                <span className="text-gray-400 text-xl">📧</span>
                <a
                  href="mailto:veersketch@gmail.com"
                  className="text-gray-400 hover:text-white transition-colors duration-300 font-light"
                >
                  veersketch@gmail.com
                </a>
              </div>
              <div className="flex items-center space-x-4">
                <span className="text-gray-400 text-xl">📍</span>
                <span className="text-gray-400 font-light">Ratnagiri, Maharashtra, India</span>
              </div>
            </div>

            {/* Social Links */}
            <div>
              <h5 className="font-medium mb-4 text-gray-300">Follow the Journey</h5>
              <div className="flex space-x-6">
                {socialLinks.map((social, index) => (
                  <motion.a
                    key={social.platform}
                    href={social.url}
                    initial={{ opacity: 0, scale: 0 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.4, delay: 0.6 + index * 0.1 }}
                    viewport={{ once: true }}
                    className="text-2xl text-gray-400 hover:text-white hover:scale-110 transition-all duration-300"
                    aria-label={social.platform}
                  >
                    {social.icon}
                  </motion.a>
                ))}
              </div>
            </div>
          </motion.div>
        </div>

        {/* Bottom Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          viewport={{ once: true }}
          className="border-t border-gray-800 pt-8 flex flex-col lg:flex-row justify-between items-center"
        >
          <p className="text-gray-500 text-sm font-light">
            © {new Date().getFullYear()} Sketch Studio. Crafted with precision and passion.
          </p>

          <div className="flex space-x-8 mt-6 lg:mt-0">
            <a href="#" className="text-gray-500 hover:text-white text-sm font-light transition-colors duration-300">
              Privacy Policy
            </a>
            <a href="#" className="text-gray-500 hover:text-white text-sm font-light transition-colors duration-300">
              Terms of Service
            </a>
            <a href="#" className="text-gray-500 hover:text-white text-sm font-light transition-colors duration-300">
              Artist Statement
            </a>
          </div>
        </motion.div>
      </div>

      {/* Back to Top Button */}
      <motion.button
        initial={{ opacity: 0, scale: 0 }}
        whileInView={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.6, delay: 0.8 }}
        viewport={{ once: true }}
        onClick={() => {
          if (typeof window !== 'undefined') {
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }
        }}
        className="fixed bottom-8 right-8 bg-white text-black p-4 rounded-full shadow-2xl hover:shadow-white/20 transition-all duration-500 z-50 group"
        aria-label="Back to top"
      >
        <motion.span
          className="text-xl"
          whileHover={{ y: -2 }}
          transition={{ duration: 0.2 }}
        >
          ↑
        </motion.span>
        <div className="absolute inset-0 bg-white rounded-full opacity-0 group-hover:opacity-10 transition-opacity duration-300"></div>
      </motion.button>
    </footer>
  );
}
