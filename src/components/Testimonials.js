import React from 'react';
import { motion } from 'framer-motion';

const testimonials = [
  {
    quote: 'Ліла допомогла мені побачити патерни, які я повторювала роками. Це не просто гра — це глибока робота з собою.',
    name: 'Олена К.',
    role: 'Психолог',
    avatar: 'О',
  },
  {
    quote: 'Після першої гри я був вражений точністю. Кубик ніби знає, куди тобі потрібно потрапити. Неймовірний досвід.',
    name: 'Андрій М.',
    role: 'Підприємець',
    avatar: 'А',
  },
  {
    quote: 'Граю вже третій рік. Кожна партія — нове відкриття. Ліла навчила мене приймати все, що приходить у житті.',
    name: 'Марія Д.',
    role: 'Йога-інструктор',
    avatar: 'М',
  },
  {
    quote: 'Як терапевтичний інструмент, Ліла не має аналогів. Рекомендую клієнтам для глибшого розуміння своїх процесів.',
    name: 'Ігор В.',
    role: 'Коуч',
    avatar: 'І',
  },
];

export default function Testimonials() {
  return (
    <section id="testimonials" className="relative py-24 sm:py-32">
      {/* Background accents */}
      <div className="absolute bottom-0 left-1/4 w-[400px] h-[400px] bg-gold-500/5 rounded-full blur-3xl" />
      <div className="absolute top-1/4 right-0 w-[300px] h-[300px] bg-purple-700/10 rounded-full blur-3xl" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section header */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.7 }}
          className="text-center max-w-3xl mx-auto mb-16 sm:mb-20"
        >
          <span className="inline-block text-gold-400 text-sm font-semibold tracking-widest uppercase mb-4">
            Відгуки
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-bold text-purple-50 mb-6">
            Що кажуть{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-gold-400">
              гравці
            </span>
          </h2>
        </motion.div>

        {/* Testimonial cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
          {testimonials.map((t, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-80px' }}
              transition={{ duration: 0.6, delay: i * 0.1 }}
              className="glass rounded-2xl p-6 sm:p-8 hover:bg-white/[0.08] transition-all duration-500 hover:shadow-xl hover:shadow-purple-500/10 group"
            >
              {/* Quote mark */}
              <div className="text-4xl font-serif text-purple-500/20 mb-4 leading-none">"</div>

              <p className="text-purple-100/70 text-base sm:text-lg leading-relaxed mb-6 italic font-light">
                {t.quote}
              </p>

              <div className="flex items-center gap-4 pt-4 border-t border-white/[0.06]">
                {/* Avatar */}
                <div className="w-11 h-11 rounded-full bg-gradient-to-br from-purple-500 to-gold-500 flex items-center justify-center text-white font-serif font-bold text-sm shrink-0">
                  {t.avatar}
                </div>
                <div>
                  <div className="text-purple-50 font-semibold text-sm">{t.name}</div>
                  <div className="text-purple-200/40 text-xs">{t.role}</div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, delay: 0.3 }}
          className="text-center mt-16"
        >
          <a
            href="#hero"
            className="inline-flex items-center gap-2 px-8 py-4 rounded-full bg-gradient-to-r from-purple-600 to-gold-500 text-white font-semibold text-lg hover:shadow-xl hover:shadow-purple-500/25 hover:scale-105 transition-all duration-300"
          >
            Розпочати свою гру
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
            </svg>
          </a>
        </motion.div>
      </div>
    </section>
  );
}
