'use client'
import React from "react";

import { motion } from "framer-motion"
interface MessageProps {
  title?: string;
  text: string;
  author?: string;
}

const Message: React.FC<MessageProps> = ({
  title = "Un mesaj special 🎁",
  text,
  author,
}) => {
  return (
    <section className=" relative flex-col items-center justify-center py-20 bg-linear-to-b from-white to-gray-300 px-2 shadow-2xl">


<div className="flex items-center justify-center overflow-hidden text-6xl md:text-8xl mb-10 ">
  <motion.h1

     initial={{ opacity: 0, y: -50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true}}
          transition={{ duration: 1, ease: "easeOut", delay: 1 }}

    className={` font-bold bg-clip-text text-transparent select-none `}
    style={{
      backgroundImage: `url(/pozaBg.jpg)`,
      backgroundSize: 'cover',
      backgroundPosition: 'center',
    }}
  >
    Pentru Mihai
  </motion.h1>
</div>



      <motion.div
       initial={{ opacity: 0, scale: 0.8 }}
  whileInView={{ opacity: 1, scale: 1 }}
  viewport={{ once: true, amount: 0.3 }}
  transition={{ duration: 1.2, ease: "easeOut" }}
      
      className="mx-auto max-w-3xl text-center bg-white/70 backdrop-blur-md p-10 rounded-3xl shadow-xl">
        <h2 className="text-3xl font-bold text-rose-600 mb-4">{title}</h2>
        <p className="text-lg text-gray-700 leading-relaxed mb-6">
          {text}
        </p>
        {author && (
          <p className="text-gray-500 italic">— {author}</p>
        )}
      </motion.div>
   

{/* <svg width="200" height="50" className="block">
  <path
    d="M5 25 Q 20 5, 40 25 T 80 25 T 120 25 T 160 25"
    fill="transparent"
    stroke="black"
    strokeWidth="2"
  />
</svg> */}



    </section>
    
  );
};

export default Message;
