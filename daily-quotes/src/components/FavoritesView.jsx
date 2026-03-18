import { motion } from 'framer-motion';
import { Trash2, Heart, Quote } from 'lucide-react';

export const FavoritesView = ({ favorites, removeFavorite }) => {
  if (favorites.length === 0) {
    return (
      <motion.div 
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex flex-col items-center justify-center py-20 text-center px-4 w-full max-w-2xl mx-auto"
      >
        <div className="w-24 h-24 bg-rose-50 dark:bg-rose-500/10 rounded-full flex items-center justify-center mb-6 shadow-inner relative">
          <Heart className="w-10 h-10 text-rose-400 dark:text-rose-500/60" />
          <div className="absolute top-2 right-2 w-3 h-3 bg-rose-300 rounded-full animate-ping"></div>
        </div>
        <h3 className="text-3xl font-bold text-slate-800 dark:text-slate-100 mb-4 tracking-tight">No favorites yet</h3>
        <p className="text-slate-500 dark:text-slate-400 max-w-sm mx-auto text-lg leading-relaxed">
          When you find a quote that inspires you, click the heart icon to save it here for later.
        </p>
      </motion.div>
    );
  }

  return (
    <div className="w-full max-w-5xl mx-auto px-4 md:px-8 pb-24">
      <div className="mb-10 text-center md:text-left">
        <h2 className="text-3xl font-bold text-slate-900 dark:text-white tracking-tight">Your Favorites</h2>
        <p className="text-slate-500 dark:text-slate-400 mt-2 text-lg">A collection of quotes that inspire you.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {favorites.map((quote, idx) => (
          <motion.div
            key={quote.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: idx * 0.05 }}
            className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-7 shadow-sm hover:shadow-[0_8px_30px_rgb(0,0,0,0.04)] dark:hover:shadow-[0_8px_30px_rgba(255,255,255,0.02)] transition-all flex flex-col group relative overflow-hidden"
          >
            {/* Subtle category gradient bar */}
            <div className={`absolute top-0 left-0 w-full h-1.5 bg-gradient-to-r ${quote.category === 'Success' ? 'from-emerald-400 to-teal-500' : quote.category === 'Discipline' ? 'from-orange-400 to-rose-500' : quote.category === 'Learning' ? 'from-blue-400 to-cyan-500' : 'from-indigo-400 to-purple-500'}`}></div>

            <div className="absolute top-6 right-6 opacity-[0.03] dark:opacity-5">
              <Quote size={60} />
            </div>

            <div className="flex-1 mb-8 relative z-10">
              <span className="inline-block px-3 py-1 bg-slate-100 dark:bg-slate-800 rounded-lg text-[10px] font-bold text-slate-600 dark:text-slate-300 uppercase tracking-widest mb-4">
                {quote.category}
              </span>
              <p className="text-slate-800 dark:text-slate-200 font-medium leading-relaxed text-lg">
                "{quote.text}"
              </p>
            </div>

            <div className="flex items-center justify-between mt-auto pt-5 border-t border-slate-100 dark:border-slate-800/80 relative z-10">
              <span className="text-sm text-slate-600 dark:text-slate-400 font-semibold tracking-wide">
                {quote.author}
              </span>
              <button
                onClick={() => removeFavorite(quote.id)}
                className="text-slate-400 hover:text-rose-500 transition-colors p-2.5 -mr-2.5 opacity-100 md:opacity-0 group-hover:opacity-100 focus:opacity-100 rounded-xl hover:bg-rose-50 dark:hover:bg-rose-500/10 active:scale-95"
                title="Remove"
              >
                <Trash2 className="w-[18px] h-[18px]" />
              </button>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
};
