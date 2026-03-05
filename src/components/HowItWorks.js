import React from 'react';
import { motion } from 'framer-motion';

const steps = [
  {
    number: '01',
    title: 'Сформулюйте запит',
    description: 'Зосередьтесь на питанні, яке вас хвилює. Це може бути життєва ситуація, внутрішній конфлікт або бажання зрозуміти себе глибше.',
    icon: (
      <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M8.228 9c.549-1.165 2.03-2 3.772-2 2.21 0 4 1.343 4 3 0 1.4-1.278 2.575-3.006 2.907-.542.104-.994.54-.994 1.093m0 3h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
      </svg>
    ),
  },
  {
    number: '02',
    title: 'Киньте кубик',
    description: 'Кубик визначить ваш крок на полі. Кожне число має свій сенс — випадковість стає інструментом вищої мудрості.',
    icon: (
      <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" />
      </svg>
    ),
  },
  {
    number: '03',
    title: 'Рухайтесь по полю',
    description: 'Потрапляйте на клітинки, що відображають стани свідомості. Стріли піднімають вас вгору, змії — повертають назад. Це дзеркало вашого життя.',
    icon: (
      <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 20l-5.447-2.724A1 1 0 013 16.382V5.618a1 1 0 011.447-.894L9 7m0 13l6-3m-6 3V7m6 10l5.447 2.724A1 1 0 0021 18.382V7.618a1 1 0 00-.553-.894L15 4m0 13V4m0 0L9 7" />
      </svg>
    ),
  },
];

export default function HowItWorks() {
  return (
    <section id="how" className="relative py-24 sm:py-32">
      {/* Background accents */}
      <div className="absolute top-1/4 right-0 w-[500px] h-[500px] bg-purple-800/8 rounded-full blur-3xl" />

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
            Як це працює
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-bold text-purple-50 mb-6">
            Три кроки до{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-gold-400">
              самопізнання
            </span>
          </h2>
        </motion.div>

        {/* Steps */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-6 lg:gap-10">
          {steps.map((step, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-80px' }}
              transition={{ duration: 0.6, delay: i * 0.2 }}
              className="relative group"
            >
              {/* Connector line (desktop) */}
              {i < steps.length - 1 && (
                <div className="hidden md:block absolute top-16 left-[calc(50%+40px)] w-[calc(100%-80px)] h-px bg-gradient-to-r from-purple-500/30 to-transparent" />
              )}

              <div className="glass rounded-2xl p-6 sm:p-8 text-center hover:bg-white/[0.08] transition-all duration-500 hover:shadow-xl hover:shadow-purple-500/10 hover:-translate-y-1 h-full">
                {/* Step number */}
                <div className="relative inline-flex items-center justify-center mb-6">
                  <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-purple-600/20 to-gold-500/10 flex items-center justify-center text-gold-400 group-hover:from-purple-500/30 group-hover:to-gold-400/20 transition-all duration-500">
                    {step.icon}
                  </div>
                  <span className="absolute -top-2 -right-2 w-7 h-7 rounded-full bg-gradient-to-br from-purple-500 to-gold-500 flex items-center justify-center text-white text-xs font-bold">
                    {step.number}
                  </span>
                </div>

                <h3 className="font-serif text-xl sm:text-2xl font-semibold text-purple-50 mb-4">
                  {step.title}
                </h3>
                <p className="text-purple-200/50 leading-relaxed">
                  {step.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
