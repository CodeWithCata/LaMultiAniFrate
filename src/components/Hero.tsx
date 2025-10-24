'use client'
import { motion } from "framer-motion";
import React, { useEffect, useState, useRef } from "react";
import { Heart } from "lucide-react";

const Hero = () => {
  const fullText = "Fratele Meu";
  const [displayedText, setDisplayedText] = useState("");
  const [isTypingComplete, setIsTypingComplete] = useState(false);
  const audioRef = useRef<HTMLAudioElement>(null);
  const [isPlaying, setIsPlaying] = useState(false);

  useEffect(() => {
    let index = 0;
    let interval: any;
    const typingSpeed = 150;

    const timeout = setTimeout(() => {
      interval = setInterval(() => {
        if (index < fullText.length) {
          setDisplayedText(fullText.substring(0, index + 1));
          index++;
        } else {
          clearInterval(interval);
          setIsTypingComplete(true);
        }
      }, typingSpeed);
    }, 1500);

    return () => {
      clearTimeout(timeout);
      if (interval) clearInterval(interval);
    };
  }, [fullText]);

  const toggleMusic = () => {
    if (!audioRef.current) return;
    if (isPlaying) {
      audioRef.current.pause();
      setIsPlaying(false);
    } else {
      audioRef.current.play().catch(() => {
        console.log("Autoplay blocked, user interaction required");
      });
      setIsPlaying(true);
    }
  };

  return (
    <motion.section 
      initial={{ opacity: 0, scale: 0.9 }}
      whileInView={{ opacity: 1, scale: 1 }}
      transition={{ duration: 1, ease: "easeOut" }}
      viewport={{ once: true }}
      className="relative flex flex-col items-center justify-center h-[600px] text-center text-white"
    >
      {/* Background */}
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{ backgroundImage: `url(/mihaiEuUrs.jpg)` }}
      ></div>
      <div className="absolute inset-0 bg-black/60"></div>

      {/* Content */}
      <div className="relative z-10 px-6 max-w-2xl">
        <motion.h1 
          initial={{ opacity: 0, y: -50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1, ease: "easeOut", delay: 1 }}
          className="text-5xl font-extrabold sm:text-6xl mb-4"
        >
          La mulți ani, <span className="text-rose-400">{displayedText}</span>
        </motion.h1>

        <motion.p 
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1, delay: 0.5 }}
          className="text-md sm:text-xl mb-6 text-gray-100 flex items-center justify-center gap-x-4"
        >
          Astăzi e ziua ta! Sper să-ți placă ce am făcut 
          <motion.span
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            viewport={{ once: true }}
            transition={{ type: "spring", stiffness: 300, damping: 20, delay: 1 }}
          >
            <Heart size={50} className="animate-pulse text-red-500" fill="red" />
          </motion.span>
        </motion.p>

        {/* Music Button */}
        <button
          onClick={toggleMusic}
          className="mt-4 px-6 py-2 rounded-xl bg-rose-400 text-white font-bold hover:bg-rose-500 transition"
        >
          {isPlaying ? "Turn Off Music" : "Turn On Music"}
        </button>

        {/* Hidden Audio */}
        <audio ref={audioRef} src="/muzica.mp3" loop className="hidden" />
      </div>
    </motion.section>
  );
};

export default Hero;
