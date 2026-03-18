import { Moon, Sun, Heart, Home } from 'lucide-react';
import { useTheme } from '../hooks/useTheme';

export const Header = ({ currentView, setCurrentView }) => {
  const { theme, toggleTheme } = useTheme();

  return (
    <header className="w-full flex justify-between items-center py-6 px-4 md:px-8 max-w-5xl mx-auto">
      <div 
        className="flex items-center gap-3 cursor-pointer group"
        onClick={() => setCurrentView('home')}
      >
        <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center text-white font-bold text-xl shadow-lg group-hover:shadow-indigo-500/30 transition-shadow transition-transform group-hover:scale-105">
          M
        </div>
        <h1 className="text-xl font-bold tracking-tight">MotivDaily</h1>
      </div>

      <div className="flex items-center gap-2">
        <button
          onClick={() => setCurrentView(currentView === 'home' ? 'favorites' : 'home')}
          className="p-3 rounded-full hover:bg-slate-200 dark:hover:bg-slate-800 transition-all active:scale-95"
          title={currentView === 'home' ? "View Favorites" : "Home"}
        >
          {currentView === 'home' ? <Heart className="w-5 h-5 text-rose-500 fill-rose-500/20" /> : <Home className="w-5 h-5 text-indigo-500" />}
        </button>
        <button
          onClick={toggleTheme}
          className="p-3 rounded-full hover:bg-slate-200 dark:hover:bg-slate-800 transition-all active:scale-95"
          title="Toggle Theme"
        >
          {theme === 'dark' ? <Sun className="w-5 h-5 text-amber-400" /> : <Moon className="w-5 h-5 text-slate-700" />}
        </button>
      </div>
    </header>
  );
};
