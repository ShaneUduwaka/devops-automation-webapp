import { RefreshCw, Heart, Share2 } from 'lucide-react';
import { CATEGORIES } from '../utils/quotesData';

export const ActionControls = ({ 
  onNewQuote, 
  isFavorite, 
  onToggleFavorite, 
  onShare, 
  selectedCategory, 
  setSelectedCategory 
}) => {
  return (
    <div className="w-full max-w-2xl mx-auto mt-8 flex flex-col sm:flex-row items-center justify-between gap-6">
      <div className="flex items-center gap-3 w-full sm:w-auto relative group">
        <select 
          value={selectedCategory}
          onChange={(e) => setSelectedCategory(e.target.value)}
          className="appearance-none bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-200 text-sm font-medium rounded-xl focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 block w-full px-5 py-3.5 pr-10 shadow-[0_2px_8px_-2px_rgba(0,0,0,0.05)] transition-all cursor-pointer outline-none hover:border-slate-300 dark:hover:border-slate-700"
        >
          {CATEGORIES.map(category => (
            <option key={category} value={category}>{category}</option>
          ))}
        </select>
        <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-4 text-slate-500">
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7"></path></svg>
        </div>
      </div>

      <div className="flex items-center gap-3 w-full sm:w-auto justify-between sm:justify-end">
        <div className="flex items-center gap-3">
          <button
            onClick={onShare}
            className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-3.5 rounded-xl shadow-[0_2px_8px_-2px_rgba(0,0,0,0.05)] hover:bg-slate-50 dark:hover:bg-slate-800 text-slate-600 dark:text-slate-400 hover:text-indigo-500 dark:hover:text-indigo-400 transition-all active:scale-95 group"
            title="Copy Quote"
          >
            <Share2 className="w-5 h-5 group-hover:scale-110 transition-transform" />
          </button>

          <button
            onClick={onToggleFavorite}
            className={`bg-white dark:bg-slate-900 border p-3.5 rounded-xl shadow-[0_2px_8px_-2px_rgba(0,0,0,0.05)] hover:bg-slate-50 dark:hover:bg-slate-800 transition-all active:scale-95 group ${
              isFavorite 
                ? 'text-rose-500 border-rose-200 dark:border-rose-900 shadow-rose-100 dark:shadow-rose-900/20' 
                : 'text-slate-600 dark:text-slate-400 border-slate-200 dark:border-slate-800 hover:text-rose-500'
            }`}
            title={isFavorite ? "Remove from Favorites" : "Save to Favorites"}
          >
            <Heart className={`w-5 h-5 group-hover:scale-110 transition-transform ${isFavorite ? 'fill-rose-500' : ''}`} />
          </button>
        </div>

        <button
          onClick={onNewQuote}
          className="bg-slate-900 dark:bg-white text-white dark:text-slate-900 px-6 py-3.5 rounded-xl font-medium shadow-lg hover:shadow-xl hover:-translate-y-0.5 transition-all active:scale-95 active:translate-y-0 flex items-center justify-center gap-2 flex-1 sm:flex-none"
        >
          <RefreshCw className="w-4 h-4" />
          <span>New Quote</span>
        </button>
      </div>
    </div>
  );
};
