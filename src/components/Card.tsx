'use client'
import { launchConfetti } from "./confettiHelper.js"; // the helper function
import React from 'react'
import {motion} from 'framer-motion'
// Define the type for the props
interface CardProps {
  img: string
  title: string
  text: string
  rotation : number
}

const Card: React.FC<CardProps> = ({ img, title, text,rotation }) => {
  return (
        <motion.div  onViewportEnter={launchConfetti}
        initial={{ opacity: 0, y: 50, scale: 0.95 }}
  whileInView={{ opacity: 1, y: 0, scale: 1 }}
  viewport={{ once: true, amount: 0.5 }}
  transition={{ duration: 0.8, ease: "easeOut" }}
        
        className={`w-[70vw]   bg-pink-50 rounded-2xl shadow-lg overflow-hidden border border-pink-200 transform transition duration-300 hover:scale-105 hover:shadow-2xl mx-auto ${ (rotation>0) ? `rotate-${rotation}` : `-rotate-15`  }`}>
      <img 
        src={img} 
        alt={title} 
        className="w-full h-82 md:h-200 object-cover"
      />
      <div className="p-6">
        <h3 className="text-xl font-semibold text-pink-700 mb-2">{title}</h3>
        <p className="text-gray-700 text-sm leading-relaxed">{text}</p>
        <div className="mt-4 flex justify-end">
          <span className="text-xs text-gray-400 italic"> fratele meu</span>
        </div>
      </div>
    </motion.div>

  )
}

export default Card
