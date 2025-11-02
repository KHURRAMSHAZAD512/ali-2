"use client"
import { motion } from "framer-motion"

export default function Hero() {
  return (
    <section className="relative overflow-hidden">
      <div className="gradient-animated text-white py-28 px-6 md:px-12 rounded-2xl mx-6 md:mx-12 shadow-soft">
        <div className="max-w-5xl mx-auto text-center">
          <motion.h1 initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }} className="text-4xl md:text-5xl font-extrabold leading-tight">
            Strategic Consulting for Global Growth
          </motion.h1>
          <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.2 }} className="mt-4 text-lg max-w-3xl mx-auto text-white/90">
            Nexora helps leaders scale operations, optimize performance and unlock new markets with data-driven strategy.
          </motion.p>

          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.4 }} className="mt-8 flex justify-center gap-4">
            <a className="btn btn-primary" href="/contact">Get Consultation</a>
            <a className="btn" href="/case-studies">View Case Studies</a>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
