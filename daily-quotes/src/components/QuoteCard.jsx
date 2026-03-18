import { motion, AnimatePresence } from 'framer-motion';
import { Quote } from 'lucide-react';
import { getGradientForSeed } from '../utils/theme';

export const QuoteCard = ({ quote }) => {
  if (!quote) return null;

  const bgGradient = getGradientForSeed(quote.id + quote.text);

  return (
    <AnimatePresence mode="wait">
      <motion.div
        key={quote.id}
        initial={{ opacity: 0, scale: 0.95, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.95, y: -20 }}
        transition={{ duration: 0.4, ease: "easeOut" }}
        className={`w-full max-w-2xl mx-auto rounded-3xl p-1 md:p-1.5 bg-gradient-to-br ${bgGradient} shadow-xl hover:shadow-2xl transition-shadow duration-300`}
      >
        <div className="bg-white/90 dark:bg-slate-950/90 backdrop-blur-sm rounded-[22px] p-8 md:p-12 h-full min-h-[300px] flex flex-col justify-center relative overflow-hidden">
          {/* Decorative quote mark */}
          <div className="absolute top-6 left-6 opacity-[0.03] dark:opacity-5 transform -rotate-12">
            <Quote size={140} />
          </div>

          <div className="relative z-10 flex flex-col gap-6">
            <div className="inline-block px-4 py-1.5 rounded-full text-xs font-semibold tracking-wider uppercase bg-slate-100 dark:bg-slate-800/80 text-slate-600 dark:text-slate-300 w-fit shadow-sm">
              {quote.category}
            </div>
            
            <h2 className="text-2xl md:text-3xl lg:text-4xl font-medium leading-relaxed md:leading-snug text-slate-800 dark:text-slate-100">
              "{quote.text}"
            </h2>
            
            <div className="flex items-center gap-4 mt-2">
              <div className="h-0.5 w-10 rounded-full bg-slate-200 dark:bg-slate-800"></div>
              <p className="text-lg md:text-xl font-medium text-slate-500 dark:text-slate-400">
                {quote.author}
              </p>
            </div>
          </div>
        </div>
      </motion.div>
    </AnimatePresence>
  );
};
