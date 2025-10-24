'use client'
import React from 'react'
import { launchConfetti } from "./confettiHelper.js"; // the helper function
import { motion } from "framer-motion"
import Lumanare from "@/components/Lumanare"
function FinalMessage() {
  return (
    <div className="relative min-h-screen flex items-center justify-center p-2 bg-fixed bg-center bg-cover" style={{ backgroundImage: 'url(/pozaFinal.jpg)' }}>
      
      {/* Overlay blur */}
      <div className="absolute inset-0 bg-black/40 backdrop-blur-md"></div>

      {/* Card */}
      <div className="relative z-10 bg-white/20 backdrop-blur-lg rounded-3xl shadow-2xl p-10 max-w-2xl text-center border border-white/10">
        <motion.h1  initial={{ opacity: 0, scale: 0.8 }}
  whileInView={{ opacity: 1, scale: 1 }}
  viewport={{ once: true, amount: 0.3 }}
  transition={{ duration: 1.2, ease: "easeOut",  }} className="text-4xl sm:text-5xl font-extrabold text-red-600 mb-6">
          La mulți ani, frate! 
        </motion.h1>
        <motion.p  initial={{ opacity: 0, scale: 0.8 }}
  whileInView={{ opacity: 1, scale: 1 }}
  viewport={{ once: true, amount: 0.3 }}
  transition={{ duration: 1.2, ease: "easeOut",delay:1}} className="text-lg sm:text-xl text-gray-100 mb-4">
          Indiferent unde ești, îți doresc multă sănătate și să ai parte de tot ce îți dorești.
        </motion.p>
        <motion.p   initial={{ opacity: 0, scale: 0.8 }}
  whileInView={{ opacity: 1, scale: 1 }}
  viewport={{ once: true, amount: 0.3 }}
  transition={{ duration: 1.2, ease: "easeOut" ,delay:2 }} className="text-lg sm:text-xl text-gray-100 mb-4">
          Multă fericire și visele să ți se îndeplinească.
        </motion.p>
        <motion.p  initial={{ opacity: 0, scale: 0.8 }}
  whileInView={{ opacity: 1, scale: 1 }}
  viewport={{ once: true, amount: 0.3 }}
  transition={{ duration: 1.2, ease: "easeOut", delay:3 }}className="text-lg sm:text-xl text-gray-100 mb-6">
          Te iubim, și pe tine și pe Bibi ❤️
        </motion.p>
            <motion.img
  initial={{ opacity: 0, scale: 0.8, x: -200 }} // start above
   onViewportEnter={() => {
    // Trigger confetti after 4s to match the animation delay
    setTimeout(() => {
      launchConfetti();
    }, 4000);
  }}
  whileInView={{ opacity: 1, scale: 1, x: 0 }}   // move to normal position
  viewport={{ once: true, }}
  
  transition={{ duration: 0.6, ease: "easeOut", delay: 4 }}
  src="/pozaFinal.jpg"
  alt="Poza fratelui"
  className="mt-6 mx-auto rounded-2xl shadow-2xl max-w-full h-auto object-cover border"
/>          <Lumanare></Lumanare>      
<div>va asteptam pe la noi</div>
      </div>

    </div>
    
  )
}

export default FinalMessage
