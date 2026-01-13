import type { Metadata } from 'next';
import { Navbar, Footer } from '@/components';
import Link from 'next/link';

export const metadata: Metadata = {
  title: 'Contact - Sketch Studio',
  description: 'Get in touch with Sketch Studio for commissions, inquiries, or collaborations.',
  keywords: ['contact', 'commission', 'art inquiry', 'collaboration'],
  openGraph: {
    title: 'Contact - Sketch Studio',
    description: 'Get in touch with Sketch Studio.',
    url: 'https://sketchstudio.com/contact',
  },
};

export default function ContactPage() {
  return (
    <div className="min-h-screen">
      <Navbar />
      <main className="pt-16">
        {/* Contact Hero Section */}
        <section className="py-20 bg-gradient-to-br from-purple-600 via-purple-700 to-purple-800">
          <div className="max-w-4xl mx-auto text-center px-4 sm:px-6 lg:px-8">
            <h1 className="text-4xl md:text-5xl font-bold text-white mb-6">
              Get In Touch
            </h1>
            <p className="text-xl text-purple-100 mb-8 max-w-2xl mx-auto">
              Ready to commission a custom sketch or have questions about my work?
              I'd love to hear from you!
            </p>
          </div>
        </section>

        {/* Contact Form & Info */}
        <section className="py-16 bg-gray-50">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid lg:grid-cols-2 gap-12">
              {/* Contact Form */}
              <div className="bg-white rounded-2xl p-8 shadow-lg">
                <h2 className="text-2xl font-bold text-gray-900 mb-6">Send a Message</h2>
                <form className="space-y-6">
                  <div className="grid md:grid-cols-2 gap-6">
                    <div>
                      <label htmlFor="firstName" className="block text-sm font-medium text-gray-700 mb-2">
                        First Name
                      </label>
                      <input
                        type="text"
                        id="firstName"
                        name="firstName"
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent outline-none transition-colors"
                        required
                      />
                    </div>
                    <div>
                      <label htmlFor="lastName" className="block text-sm font-medium text-gray-700 mb-2">
                        Last Name
                      </label>
                      <input
                        type="text"
                        id="lastName"
                        name="lastName"
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent outline-none transition-colors"
                        required
                      />
                    </div>
                  </div>

                  <div>
                    <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-2">
                      Email
                    </label>
                    <input
                      type="email"
                      id="email"
                      name="email"
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent outline-none transition-colors"
                      required
                    />
                  </div>

                  <div>
                    <label htmlFor="subject" className="block text-sm font-medium text-gray-700 mb-2">
                      Subject
                    </label>
                    <select
                      id="subject"
                      name="subject"
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent outline-none transition-colors"
                    >
                      <option value="">Select a subject</option>
                      <option value="commission">Commission Request</option>
                      <option value="inquiry">General Inquiry</option>
                      <option value="collaboration">Collaboration</option>
                      <option value="other">Other</option>
                    </select>
                  </div>

                  <div>
                    <label htmlFor="message" className="block text-sm font-medium text-gray-700 mb-2">
                      Message
                    </label>
                    <textarea
                      id="message"
                      name="message"
                      rows={6}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent outline-none transition-colors resize-none"
                      placeholder="Tell me about your project or inquiry..."
                      required
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full bg-gradient-to-r from-purple-600 to-purple-700 text-white py-4 px-6 rounded-lg font-semibold hover:from-purple-700 hover:to-purple-800 transition-all duration-300 shadow-lg hover:shadow-xl"
                  >
                    Send Message
                  </button>
                </form>
              </div>

              {/* Contact Info & FAQ */}
              <div className="space-y-8">
                {/* Contact Info */}
                <div className="bg-white rounded-2xl p-8 shadow-lg">
                  <h2 className="text-2xl font-bold text-gray-900 mb-6">Contact Information</h2>
                  <div className="space-y-4">
                    <div className="flex items-center space-x-4">
                      <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center">
                        <span className="text-2xl">📧</span>
                      </div>
                      <div>
                        <p className="font-semibold text-gray-900">Email</p>
                        <a href="mailto:veersketch@gmail.com" className="text-purple-600 hover:text-purple-800 transition-colors">
                          veersketch@gmail.com
                        </a>
                      </div>
                    </div>

                    <div className="flex items-center space-x-4">
                      <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center">
                        <span className="text-2xl">📍</span>
                      </div>
                      <div>
                        <p className="font-semibold text-gray-900">Location</p>
                        <p className="text-gray-600">Ratnagiri, Maharashtra, India</p>
                      </div>
                    </div>

                    <div className="flex items-center space-x-4">
                      <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center">
                        <span className="text-2xl">⏰</span>
                      </div>
                      <div>
                        <p className="font-semibold text-gray-900">Response Time</p>
                        <p className="text-gray-600">Within 24-48 hours</p>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Social Links */}
                <div className="bg-white rounded-2xl p-8 shadow-lg">
                  <h2 className="text-2xl font-bold text-gray-900 mb-6">Follow Me</h2>
                  <div className="grid grid-cols-3 gap-4">
                    <a
                      href="https://www.instagram.com/veersketch/"
                      className="flex flex-col items-center p-4 bg-gray-50 rounded-lg hover:bg-purple-50 transition-colors group"
                    >
                      <span className="text-3xl mb-2 group-hover:scale-110 transition-transform">📷</span>
                      <span className="text-sm font-medium text-gray-700">Instagram</span>
                    </a>
                    <a
                      href="#"
                      className="flex flex-col items-center p-4 bg-gray-50 rounded-lg hover:bg-purple-50 transition-colors group"
                    >
                      <span className="text-3xl mb-2 group-hover:scale-110 transition-transform">💼</span>
                      <span className="text-sm font-medium text-gray-700">LinkedIn</span>
                    </a>
                    <a
                      href="mailto:contact@sketchstudio.com"
                      className="flex flex-col items-center p-4 bg-gray-50 rounded-lg hover:bg-purple-50 transition-colors group"
                    >
                      <span className="text-3xl mb-2 group-hover:scale-110 transition-transform">✉️</span>
                      <span className="text-sm font-medium text-gray-700">Email</span>
                    </a>
                  </div>
                </div>

                {/* Quick Links */}
                <div className="bg-white rounded-2xl p-8 shadow-lg">
                  <h2 className="text-2xl font-bold text-gray-900 mb-6">Quick Links</h2>
                  <div className="space-y-3">
                    <Link href="/gallery" className="block text-purple-600 hover:text-purple-800 transition-colors">
                      → View Gallery
                    </Link>
                    <Link href="/about" className="block text-purple-600 hover:text-purple-800 transition-colors">
                      → About the Artist
                    </Link>
                    <Link href="/#contact" className="block text-purple-600 hover:text-purple-800 transition-colors">
                      → Back to Top
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
