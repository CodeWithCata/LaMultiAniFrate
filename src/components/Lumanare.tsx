'use client'
import { motion, AnimatePresence } from 'framer-motion';
import React, { useState } from 'react';
import { Sparkles } from 'lucide-react';

const InteractiveCandle = () => {
  const [isLit, setIsLit] = useState(true);
  const [blowStrength, setBlowStrength] = useState(0);

  const toggleFlame = () => {
    if (isLit) {
      // Simulate blow effect
      setBlowStrength(1);
      setTimeout(() => {
        setBlowStrength(0);
        setIsLit(false);
      }, 500);
    } else {
      setIsLit(true);
    }
  };

  return (
    <div className="flex flex-col items-center mt-10 relative " >
      {/* Sparks particles */}
      <AnimatePresence>
        {isLit && (
          <>
            {[...Array(8)].map((_, i) => (
              <motion.div
                key={i}
                className="absolute w-1 h-1 bg-yellow-400 rounded-full"
                initial={{ 
                  x: 0, 
                  y: -30,
                  opacity: 1,
                  scale: 0
                }}
                animate={{
                  x: (Math.random() - 0.5) * 40,
                  y: -30 + (Math.random() * -40),
                  opacity: [1, 0],
                  scale: [0, 1, 0]
                }}
                transition={{
                  duration: 1.5 + Math.random(),
                  repeat: Infinity,
                  delay: Math.random() * 2,
                  ease: "easeOut"
                }}
              />
            ))}
          </>
        )}
      </AnimatePresence>

      {/* Main flame - layered */}
      <AnimatePresence>
        {isLit && (
          <>
            {/* Inner white core */}
            <motion.div
              className="absolute -top-10 w-3 h-8 bg-white rounded-full blur-[2px] z-20"
              initial={{ scale: 0, y: 0, opacity: 0 }}
              animate={{
                scale: blowStrength > 0 ? [1, 0.5, 0] : [1, 1.1, 1],
                rotate: blowStrength > 0 ? [0, 45, 90] : [-3, 3, -3],
                y: blowStrength > 0 ? [0, -5, -10] : [0, -3, 0],
                opacity: blowStrength > 0 ? [1, 0.5, 0] : 1,
                x: blowStrength > 0 ? [0, 15, 30] : 0
              }}
              exit={{ scale: 0, opacity: 0, x: 20, y: -10 }}
              transition={{
                duration: blowStrength > 0 ? 0.5 : 0.8,
                repeat: blowStrength > 0 ? 0 : Infinity,
                repeatType: 'mirror',
                ease: 'easeInOut'
              }}
            />

            {/* Middle yellow flame */}
            <motion.div
              className="absolute -top-12 w-5 h-10 bg-yellow-400 rounded-full blur-[3px] z-10"
              initial={{ scale: 0, y: 0, opacity: 0 }}
              animate={{
                scale: blowStrength > 0 ? [1, 0.6, 0] : [1, 1.15, 1],
                rotate: blowStrength > 0 ? [0, 40, 80] : [-5, 5, -5],
                y: blowStrength > 0 ? [0, -4, -8] : [0, -2, 0],
                opacity: blowStrength > 0 ? [1, 0.6, 0] : 1,
                x: blowStrength > 0 ? [0, 12, 25] : 0
              }}
              exit={{ scale: 0, opacity: 0, x: 15, y: -8 }}
              transition={{
                duration: blowStrength > 0 ? 0.5 : 1,
                repeat: blowStrength > 0 ? 0 : Infinity,
                repeatType: 'mirror',
                ease: 'easeInOut'
              }}
            />

            {/* Outer orange flame */}
            <motion.div
              className="absolute -top-11 w-6 h-12 bg-orange-500 rounded-full blur-sm"
              initial={{ scale: 0, y: 0, opacity: 0 }}
              animate={{
                scale: blowStrength > 0 ? [1, 0.7, 0] : [1, 1.2, 1],
                rotate: blowStrength > 0 ? [0, 35, 70] : [-8, 8, -8],
                y: blowStrength > 0 ? [0, -3, -6] : [0, -1, 0],
                opacity: blowStrength > 0 ? [1, 0.7, 0] : [0.9, 1, 0.9],
                x: blowStrength > 0 ? [0, 10, 20] : 0
              }}
              exit={{ scale: 0, opacity: 0, x: 10, y: -5 }}
              transition={{
                duration: blowStrength > 0 ? 0.5 : 1.2,
                repeat: blowStrength > 0 ? 0 : Infinity,
                repeatType: 'mirror',
                ease: 'easeInOut'
              }}
            />
          </>
        )}
      </AnimatePresence>

      {/* Flame glow - multiple layers */}
      <AnimatePresence>
        {isLit && (
          <>
            <motion.div
              className="absolute -top-8 w-16 h-16 rounded-full bg-orange-400 opacity-40 blur-2xl"
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ 
                opacity: [0.3, 0.5, 0.3],
                scale: [0.9, 1.1, 0.9]
              }}
              exit={{ opacity: 0, scale: 0.5 }}
              transition={{ duration: 1.5, repeat: Infinity, repeatType: 'mirror' }}
            />
            <motion.div
              className="absolute -top-10 w-24 h-24 rounded-full bg-yellow-300 opacity-20 blur-3xl"
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ 
                opacity: [0.15, 0.25, 0.15],
                scale: [0.8, 1.2, 0.8]
              }}
              exit={{ opacity: 0, scale: 0.5 }}
              transition={{ duration: 2, repeat: Infinity, repeatType: 'mirror' }}
            />
          </>
        )}
      </AnimatePresence>

      {/* Smoke when blown out */}
      <AnimatePresence>
        {!isLit && (
          <>
            {[...Array(5)].map((_, i) => (
              <motion.div
                key={i}
                className="absolute -top-6 w-3 h-3 bg-gray-400 rounded-full blur-md"
                initial={{ 
                  x: 0, 
                  y: 0,
                  opacity: 0.6,
                  scale: 0.5
                }}
                animate={{
                  x: (Math.random() - 0.5) * 20,
                  y: -40 - (i * 10),
                  opacity: 0,
                  scale: [0.5, 1.5]
                }}
                exit={{ opacity: 0 }}
                transition={{
                  duration: 2,
                  delay: i * 0.1,
                  ease: "easeOut"
                }}
              />
            ))}
          </>
        )}
      </AnimatePresence>

      {/* Candle body with wax drips */}
      <div className="relative">
        <motion.div
          onClick={toggleFlame}
          className="w-10 h-28 bg-gradient-to-b from-yellow-200 via-yellow-300 to-yellow-400 rounded-lg relative z-0 shadow-xl cursor-pointer hover:scale-105 transition-transform border-2 border-yellow-500/30"
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
        >
          {/* Wax texture */}
          <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent rounded-lg"></div>
          
          {/* Melted wax drips */}
          {isLit && (
            <>
              <motion.div
                className="absolute top-0 left-1 w-1 h-4 bg-yellow-400 rounded-full"
                animate={{ height: [4, 8, 4] }}
                transition={{ duration: 3, repeat: Infinity }}
              />
              <motion.div
                className="absolute top-0 right-1 w-1 h-6 bg-yellow-400 rounded-full"
                animate={{ height: [6, 10, 6] }}
                transition={{ duration: 4, repeat: Infinity, delay: 0.5 }}
              />
            </>
          )}
        </motion.div>

        {/* Wick */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1 w-0.5 h-2 bg-gray-800 rounded-full"></div>
      </div>

      {/* Button with icon */}
      <motion.button
        onClick={toggleFlame}
        className="mt-10 px-8 py-3 rounded-xl bg-gradient-to-r from-blue-500 to-blue-600 text-white font-bold hover:from-blue-600 hover:to-blue-700 transition-all shadow-lg flex items-center gap-2"
        whileHover={{ scale: 1.05, boxShadow: "0 10px 30px rgba(59, 130, 246, 0.4)" }}
        whileTap={{ scale: 0.95 }}
      >
        {isLit ? (
          <>
            💨 Suflă lumânarea
          </>
        ) : (
          <>
            <Sparkles size={20} />
            Aprinde lumânarea
          </>
        )}
      </motion.button>

  
    </div>
  );
};

export default InteractiveCandle;