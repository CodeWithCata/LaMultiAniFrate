'use client'

import React from 'react'
import { motion } from 'framer-motion'

export default function Memories() {
  return (
    <section className="w-full flex flex-col items-center justify-center py-16 px-4 bg-linear-to-b from-gray-900 via-gray-800 to-gray-900">
      
      {/* Titlu principal */}
      <motion.h1
        className="text-4xl md:text-5xl lg:text-6xl font-bold text-center text-transparent bg-clip-text bg-linear-to-r from-gray-200 via-gray-500 to-white"
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.5 }}
        transition={{ duration: 1 }}
      >
        Timpul a trecut
      </motion.h1>

      {/* Subtitlu */}
      <motion.h2
        className="mt-6 text-xl md:text-2xl lg:text-3xl text-gray-200 text-center"
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.5 }}
        transition={{ duration: 1, delay: 0.3 }}
      >
        Dar amintirile au rămas
      </motion.h2>

    </section>
  )
}
