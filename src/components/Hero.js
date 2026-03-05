import React from 'react';
import { motion } from 'framer-motion';

function BlurCircle({ className, delay = 0 }) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.5 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 2, delay }}
      className={`absolute rounded-full blur-3xl ${className}`}
    />
  );
}

export default function Hero() {
  return (
    <section id="hero" className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Animated blur circles */}
      <BlurCircle
        className="w-[500px] h-[500px] bg-purple-700/30 top-[-10%] left-[-10%] animate-float"
        delay={0}
      />
      <BlurCircle
        className="w-[400px] h-[400px] bg-gold-500/15 bottom-[-5%] right-[-5%] animate-float-delayed"
        delay={0.5}
      />
      <BlurCircle
        className="w-[300px] h-[300px] bg-purple-500/20 top-[30%] right-[10%] animate-float-slow"
        delay={1}
      />
      <BlurCircle
        className="w-[200px] h-[200px] bg-gold-400/10 bottom-[20%] left-[15%] animate-float"
        delay={1.5}
      />
      <BlurCircle
        className="w-[350px] h-[350px] bg-purple-900/25 top-[60%] left-[40%] animate-float-delayed"
        delay={0.8}
      />

      {/* Grid pattern overlay */}
      <div
        className="absolute inset-0 opacity-[0.03]"
        style={{
          backgroundImage: `linear-gradient(rgba(168,85,247,0.3) 1px, transparent 1px), linear-gradient(90deg, rgba(168,85,247,0.3) 1px, transparent 1px)`,
          backgroundSize: '60px 60px',
        }}
      />

      {/* Content */}
      <div className="relative z-10 text-center px-4 max-w-4xl mx-auto">
        {/* Small tag */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full glass mb-8"
        >
          <span className="w-2 h-2 rounded-full bg-gold-400 animate-pulse" />
          <span className="text-xs sm:text-sm text-purple-200/80 font-medium tracking-wide">
            Стародавня мудрість у сучасному форматі
          </span>
        </motion.div>

        {/* Main heading */}
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.5 }}
          className="font-serif text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-bold leading-tight mb-6"
        >
          <span className="gradient-text">Ліла</span>
          <span className="text-purple-100">: Гра </span>
          <span className="text-gold-400">Життя</span>
        </motion.h1>

        {/* Subtitle */}
        <motion.p
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.7 }}
          className="text-lg sm:text-xl md:text-2xl text-purple-200/60 max-w-2xl mx-auto mb-10 leading-relaxed font-light"
        >
          Тисячолітня гра трансформації свідомості.
          <br className="hidden sm:block" />
          Пізнай себе через 72 стани буття.
        </motion.p>

        {/* CTA Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.9 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-4"
        >
          <a
            href="#board"
            className="group relative px-8 py-4 rounded-full bg-gradient-to-r from-purple-600 to-gold-500 text-white font-semibold text-lg overflow-hidden transition-all duration-300 hover:shadow-xl hover:shadow-purple-500/25 hover:scale-105"
          >
            <span className="relative z-10">Почати подорож</span>
            <div className="absolute inset-0 bg-gradient-to-r from-gold-500 to-purple-600 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
          </a>
          <a
            href="#about"
            className="px-8 py-4 rounded-full glass text-purple-200 font-medium hover:bg-white/10 transition-all duration-300 hover:scale-105"
          >
            Дізнатися більше
          </a>
        </motion.div>

        {/* Scroll indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 2 }}
          className="absolute bottom-8 left-1/2 -translate-x-1/2"
        >
          <motion.div
            animate={{ y: [0, 10, 0] }}
            transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
            className="w-6 h-10 rounded-full border-2 border-purple-400/30 flex items-start justify-center p-1.5"
          >
            <div className="w-1.5 h-3 rounded-full bg-purple-400/50" />
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
