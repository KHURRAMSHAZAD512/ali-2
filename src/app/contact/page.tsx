"use client"

import { motion } from "framer-motion"

export default function Contact() {
  return (
    <motion.section
      className="min-h-screen bg-gradient-to-br from-blue-50 to-gray-100 dark:from-gray-900 dark:to-gray-800 py-20 px-6"
      initial={{ opacity: 0, y: 25 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.7 }}
    >
      <div className="max-w-4xl mx-auto text-center">
        <h1 className="text-4xl font-bold text-blue-800 dark:text-white mb-4">
          Contact <span className="text-blue-500">Nexora</span>
        </h1>
        <p className="text-gray-600 dark:text-gray-300 mb-10">
          Let's discuss how we can help your business grow. Reach out anytime!
        </p>

        <form
          className="bg-white dark:bg-gray-900 shadow-lg rounded-2xl p-8 text-left space-y-6"
          onSubmit={(e) => e.preventDefault()}
        >
          <div className="grid md:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm text-gray-700 dark:text-gray-300 mb-1 font-medium">
                Full Name
              </label>
              <input
                type="text"
                placeholder="John Doe"
                className="w-full px-4 py-3 rounded-xl border border-gray-300 dark:border-gray-700 bg-gray-50 dark:bg-gray-800 text-gray-900 dark:text-gray-100 focus:ring-2 focus:ring-blue-500 outline-none"
              />
            </div>
            <div>
              <label className="block text-sm text-gray-700 dark:text-gray-300 mb-1 font-medium">
                Email Address
              </label>
              <input
                type="email"
                placeholder="john@example.com"
                className="w-full px-4 py-3 rounded-xl border border-gray-300 dark:border-gray-700 bg-gray-50 dark:bg-gray-800 text-gray-900 dark:text-gray-100 focus:ring-2 focus:ring-blue-500 outline-none"
              />
            </div>
          </div>

          <div>
            <label className="block text-sm text-gray-700 dark:text-gray-300 mb-1 font-medium">
              Message
            </label>
            <textarea
              rows={5}
              placeholder="Write your message here..."
              className="w-full px-4 py-3 rounded-xl border border-gray-300 dark:border-gray-700 bg-gray-50 dark:bg-gray-800 text-gray-900 dark:text-gray-100 focus:ring-2 focus:ring-blue-500 outline-none resize-none"
            ></textarea>
          </div>

          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.97 }}
            className="w-full bg-blue-600 hover:bg-blue-700 text-white py-3 rounded-xl font-semibold transition"
          >
            Send Message
          </motion.button>
        </form>

        <div className="mt-12 text-gray-700 dark:text-gray-300 text-sm">
          <p>📍 Office: Lahore, Pakistan</p>
          <p>📧 Email: contact@nexora.com</p>
          <p>📞 Phone: +92 300 1234567</p>
        </div>
      </div>
    </motion.section>
  )
}
