import React from 'react';
import { motion } from 'framer-motion';

const fadeInUp = {
  initial: { opacity: 0, y: 40 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: '-100px' },
  transition: { duration: 0.7 },
};

export default function About() {
  const features = [
    {
      icon: (
        <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
        </svg>
      ),
      title: 'Стародавнє коріння',
      desc: 'Ліла — гра, що зародилася в Індії тисячі років тому як інструмент духовного самопізнання та медитації.',
    },
    {
      icon: (
        <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 5a1 1 0 011-1h14a1 1 0 011 1v2a1 1 0 01-1 1H5a1 1 0 01-1-1V5zM4 13a1 1 0 011-1h6a1 1 0 011 1v6a1 1 0 01-1 1H5a1 1 0 01-1-1v-6zM16 13a1 1 0 011-1h2a1 1 0 011 1v6a1 1 0 01-1 1h-2a1 1 0 01-1-1v-6z" />
        </svg>
      ),
      title: '72 стани буття',
      desc: 'Кожна клітинка ігрового поля — це окремий стан свідомості, від базових емоцій до вищого просвітлення.',
    },
    {
      icon: (
        <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M13 10V3L4 14h7v7l9-11h-7z" />
        </svg>
      ),
      title: 'Трансформація',
      desc: 'Гра стає дзеркалом вашого внутрішнього світу, відкриваючи приховані патерни та шлях до зростання.',
    },
  ];

  return (
    <section id="about" className="relative py-24 sm:py-32">
      {/* Background accent */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[600px] bg-purple-800/10 rounded-full blur-3xl" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section header */}
        <motion.div {...fadeInUp} className="text-center max-w-3xl mx-auto mb-16 sm:mb-20">
          <span className="inline-block text-gold-400 text-sm font-semibold tracking-widest uppercase mb-4">
            Про гру
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-bold text-purple-50 mb-6">
            Дзеркало вашої{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-gold-400">
              свідомості
            </span>
          </h2>
          <p className="text-purple-200/60 text-lg leading-relaxed">
            Ліла — це не просто настільна гра. Це стародавня система самопізнання,
            що використовує ігрове поле з 72 клітинок, кожна з яких символізує
            певний стан буття на шляху людської свідомості.
          </p>
        </motion.div>

        {/* Feature cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8">
          {features.map((feature, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-80px' }}
              transition={{ duration: 0.6, delay: i * 0.15 }}
              className="group glass rounded-2xl p-6 sm:p-8 hover:bg-white/[0.08] transition-all duration-500 hover:shadow-xl hover:shadow-purple-500/10 hover:-translate-y-1"
            >
              <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-purple-600/30 to-gold-500/20 flex items-center justify-center text-gold-400 mb-5 group-hover:from-purple-500/40 group-hover:to-gold-400/30 transition-all duration-500">
                {feature.icon}
              </div>
              <h3 className="font-serif text-xl font-semibold text-purple-50 mb-3">
                {feature.title}
              </h3>
              <p className="text-purple-200/50 leading-relaxed">
                {feature.desc}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
