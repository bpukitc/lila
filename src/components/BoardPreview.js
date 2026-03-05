import React from 'react';
import { motion } from 'framer-motion';

const BOARD_LABELS = [
  // Row 8 (top, 65-72) - reversed for boustrophedon
  '72\nКосмічна\nсвідомість', '71\nТамас', '70\nРаджас', '69\nСаттва',
  '68\nЕго', '67\nПрана', '66\nПростір', '65\nВнутрішній\nсвіт',
  // Row 7 (57-64)
  '57\nНейтральність', '58\nРадість\nбуття', '59\nПозитивний\nінтелект', '60\nРозпізна-\nвання',
  '61\nСовість', '62\nБлаженство', '63\nДухов.\nвідданість', '64\nФеноме-\nнальний світ',
  // Row 6 (56-49) - reversed
  '56\nВищий\nрозум', '55\nЕгоїзм', '54\nАпарігра-\nха', '53\nАстральний\nплан',
  '52\nНасильство', '51\nЗемля', '50\nПлан\nреальності', '49\nПлан\nкарми',
  // Row 5 (41-48)
  '41\nЛюдський\nплан', '42\nКнига\nзнань', '43\nВроджена\nмудрість', '44\nІнтуїція',
  '45\nПравильне\nзнання', '46\nРозпізна-\nвання', '47\nПлан\nнейтральності', '48\nСонячний\nплан',
  // Row 4 (40-33) - reversed
  '40\nПлан\nрівноваги', '39\nМилосердя', '38\nРелігія', '37\nДхарма',
  '36\nСмуток', '35\nНебесний\nплан', '34\nОчищення', '33\nАромат',
  // Row 3 (25-32)
  '25\nДобре\nздоров\'я', '26\nРозчару-\nвання', '27\nСпівчуття', '28\nПлан\nкарми',
  '29\nПравильна\nдія', '30\nДобрі\nвчинки', '31\nПлан\nсвятості', '32\nПлан\nрадості',
  // Row 2 (24-17) - reversed
  '24\nПоганий\nвчинок', '23\nНебесний\nплан', '22\nПлан\nрадості', '21\nСпокута',
  '20\nМилосердя', '19\nНижчий\nплан', '18\nПлан\nрадості', '17\nСпівчуття',
  // Row 1 (bottom, 1-8)
  '1\nНарод-\nження', '2\nМайя', '3\nГнів', '4\nЖадібність',
  '5\nФізичний\nплан', '6\nОмана', '7\nМарнославство', '8\nЖадоба',
];

// Special cells with distinct styling
const SPECIAL_CELLS = {
  0: 'from-gold-400/40 to-purple-500/30',     // 72 - Cosmic consciousness
  56: 'from-purple-600/30 to-gold-400/20',     // 1 - Birth
};

// Snake (arrows going down) cells
const SNAKE_CELLS = [3, 6, 11, 19, 26, 35, 43, 51, 55, 67];
// Ladder (arrows going up) cells
const ARROW_CELLS = [1, 8, 14, 21, 29, 37, 44, 52, 58, 63];

function getCellColor(index) {
  if (SPECIAL_CELLS[index]) return SPECIAL_CELLS[index];
  if (SNAKE_CELLS.includes(index)) return 'from-red-500/15 to-red-900/10';
  if (ARROW_CELLS.includes(index)) return 'from-emerald-500/15 to-emerald-900/10';

  const row = Math.floor(index / 8);
  if (row % 2 === 0) return 'from-purple-600/10 to-purple-800/10';
  return 'from-purple-700/10 to-purple-900/10';
}

export default function BoardPreview() {
  return (
    <section id="board" className="relative py-24 sm:py-32">
      {/* Background accents */}
      <div className="absolute top-1/2 left-0 -translate-y-1/2 w-[400px] h-[400px] bg-purple-700/10 rounded-full blur-3xl" />
      <div className="absolute bottom-0 right-0 w-[300px] h-[300px] bg-gold-500/5 rounded-full blur-3xl" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section header */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.7 }}
          className="text-center max-w-3xl mx-auto mb-12 sm:mb-16"
        >
          <span className="inline-block text-gold-400 text-sm font-semibold tracking-widest uppercase mb-4">
            Ігрове поле
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-bold text-purple-50 mb-6">
            72 клітинки{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-gold-400">
              долі
            </span>
          </h2>
          <p className="text-purple-200/60 text-lg">
            Кожна клітинка — це стан свідомості. Від народження до космічної свідомості.
          </p>
        </motion.div>

        {/* Board grid */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, margin: '-50px' }}
          transition={{ duration: 0.8 }}
          className="glass rounded-3xl p-3 sm:p-6 glow max-w-5xl mx-auto"
        >
          <div className="grid grid-cols-8 gap-1 sm:gap-1.5">
            {BOARD_LABELS.map((label, i) => {
              const lines = label.split('\n');
              const number = lines[0];
              const text = lines.slice(1).join(' ');
              return (
                <motion.div
                  key={i}
                  whileHover={{ scale: 1.08, zIndex: 10 }}
                  transition={{ type: 'spring', stiffness: 400, damping: 20 }}
                  className={`relative aspect-square rounded-lg sm:rounded-xl bg-gradient-to-br ${getCellColor(i)} border border-white/[0.06] cursor-pointer flex flex-col items-center justify-center p-0.5 sm:p-1.5 hover:border-purple-400/30 hover:shadow-lg hover:shadow-purple-500/20 transition-all duration-300 group overflow-hidden`}
                >
                  <span className="text-[8px] sm:text-xs font-bold text-gold-400/80 group-hover:text-gold-300 transition-colors leading-none">
                    {number}
                  </span>
                  <span className="text-[5px] sm:text-[9px] text-purple-200/40 group-hover:text-purple-200/70 transition-colors text-center leading-tight mt-0.5 hidden xs:block">
                    {text}
                  </span>
                  {/* Hover glow effect */}
                  <div className="absolute inset-0 bg-gradient-to-br from-purple-400/0 to-gold-400/0 group-hover:from-purple-400/10 group-hover:to-gold-400/5 rounded-lg sm:rounded-xl transition-all duration-500" />
                </motion.div>
              );
            })}
          </div>

          {/* Legend */}
          <div className="flex flex-wrap items-center justify-center gap-4 sm:gap-6 mt-4 sm:mt-6 pt-4 border-t border-white/[0.06]">
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 rounded-sm bg-gradient-to-br from-emerald-500/30 to-emerald-800/20 border border-emerald-500/20" />
              <span className="text-xs text-purple-200/40">Стріли (підйом)</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 rounded-sm bg-gradient-to-br from-red-500/30 to-red-800/20 border border-red-500/20" />
              <span className="text-xs text-purple-200/40">Змії (спуск)</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 rounded-sm bg-gradient-to-br from-gold-400/40 to-purple-500/30 border border-gold-400/20" />
              <span className="text-xs text-purple-200/40">Космічна свідомість</span>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
