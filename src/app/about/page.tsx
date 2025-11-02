"use client"

import { motion } from "framer-motion"

export default function About() {
  return (
    <motion.section
      className="min-h-screen bg-gradient-to-br from-gray-50 via-white to-blue-50 dark:from-gray-900 dark:via-gray-800 dark:to-blue-900 py-20 px-6"
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.7 }}
    >
      <div className="max-w-5xl mx-auto text-center">
        <h1 className="text-4xl font-extrabold text-blue-800 dark:text-blue-300 mb-6">
          About <span className="text-blue-500">Nexora</span>
        </h1>
        <p className="text-lg text-gray-700 dark:text-gray-300 leading-relaxed mb-12">
          Nexora is a global business consulting firm committed to driving growth,
          innovation, and operational excellence for organizations worldwide.
          With a team of experienced consultants, we help businesses navigate complex
          challenges, build effective strategies, and achieve measurable results.
        </p>

        <div className="grid md:grid-cols-3 gap-8 mt-10">
          <motion.div
            whileHover={{ y: -8 }}
            className="bg-white dark:bg-gray-800 rounded-2xl shadow-md p-6"
          >
            <h3 className="text-xl font-semibold text-blue-600 mb-2">Our Vision</h3>
            <p className="text-gray-600 dark:text-gray-300 text-sm">
              Empowering enterprises through data-driven strategies that accelerate
              transformation and growth.
            </p>
          </motion.div>

          <motion.div
            whileHover={{ y: -8 }}
            className="bg-white dark:bg-gray-800 rounded-2xl shadow-md p-6"
          >
            <h3 className="text-xl font-semibold text-blue-600 mb-2">Our Mission</h3>
            <p className="text-gray-600 dark:text-gray-300 text-sm">
              To deliver innovative business solutions that combine technology, creativity,
              and strategic insight.
            </p>
          </motion.div>

          <motion.div
            whileHover={{ y: -8 }}
            className="bg-white dark:bg-gray-800 rounded-2xl shadow-md p-6"
          >
            <h3 className="text-xl font-semibold text-blue-600 mb-2">Our Values</h3>
            <p className="text-gray-600 dark:text-gray-300 text-sm">
              Integrity, collaboration, and excellence are the core values that define
              every Nexora partnership.
            </p>
          </motion.div>
        </div>
      </div>
    </motion.section>
  )
}
