import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Header } from './components/Header';
import { QuoteCard } from './components/QuoteCard';
import { ActionControls } from './components/ActionControls';
import { FavoritesView } from './components/FavoritesView';
import { useQuotes } from './hooks/useQuotes';
import { useFavorites } from './hooks/useFavorites';

function App() {
  const [currentView, setCurrentView] = useState('home');
  const { currentQuote, selectedCategory, setSelectedCategory, getRandomQuote } = useQuotes();
  const { favorites, addFavorite, removeFavorite, isFavorite } = useFavorites();

  const handleToggleFavorite = () => {
    if (!currentQuote) return;
    if (isFavorite(currentQuote.id)) {
      removeFavorite(currentQuote.id);
    } else {
      addFavorite(currentQuote);
    }
  };

  const handleShare = async () => {
    if (!currentQuote) return;
    const textToShare = `"${currentQuote.text}" - ${currentQuote.author}`;
    
    try {
      if (navigator.share) {
        await navigator.share({
          title: 'Daily Motivation',
          text: textToShare,
        });
      } else {
        await navigator.clipboard.writeText(textToShare);
        alert('Quote copied to clipboard!');
      }
    } catch (err) {
      console.error('Error sharing', err);
    }
  };

  return (
    <div className="min-h-screen font-sans selection:bg-indigo-500/30 overflow-x-hidden">
      <Header currentView={currentView} setCurrentView={setCurrentView} />

      <main className="w-full">
        <AnimatePresence mode="wait">
          {currentView === 'home' ? (
            <motion.div
              key="home"
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.3 }}
              className="px-4 md:px-8 max-w-5xl mx-auto py-4 md:py-12"
            >
              <QuoteCard quote={currentQuote} />
              
              <ActionControls 
                onNewQuote={getRandomQuote}
                isFavorite={currentQuote ? isFavorite(currentQuote.id) : false}
                onToggleFavorite={handleToggleFavorite}
                onShare={handleShare}
                selectedCategory={selectedCategory}
                setSelectedCategory={setSelectedCategory}
              />
            </motion.div>
          ) : (
            <motion.div
              key="favorites"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 20 }}
              transition={{ duration: 0.3 }}
              className="py-6"
            >
              <FavoritesView favorites={favorites} removeFavorite={removeFavorite} />
            </motion.div>
          )}
        </AnimatePresence>
      </main>
    </div>
  );
}

export default App;
