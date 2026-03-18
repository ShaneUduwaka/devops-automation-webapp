import { useState, useEffect, useCallback } from 'react';
import { QUOTES } from '../utils/quotesData';

const getDailyQuoteIndex = () => {
  const today = new Date().toISOString().split('T')[0];
  let hash = 0;
  for (let i = 0; i < today.length; i++) {
    hash = today.charCodeAt(i) + ((hash << 5) - hash);
  }
  return Math.abs(hash) % QUOTES.length;
};

export const useQuotes = () => {
  const [dailyQuote, setDailyQuote] = useState(null);
  const [currentQuote, setCurrentQuote] = useState(null);
  const [selectedCategory, setSelectedCategory] = useState("All");

  useEffect(() => {
    const index = getDailyQuoteIndex();
    setDailyQuote(QUOTES[index]);
    setCurrentQuote(QUOTES[index]);
  }, []);

  const getRandomQuote = useCallback(() => {
    let filteredQuotes = QUOTES;
    if (selectedCategory !== "All") {
      filteredQuotes = QUOTES.filter(q => q.category === selectedCategory);
    }
    
    if (filteredQuotes.length === 0) filteredQuotes = QUOTES;

    const randomIndex = Math.floor(Math.random() * filteredQuotes.length);
    setCurrentQuote(filteredQuotes[randomIndex]);
  }, [selectedCategory]);

  return {
    dailyQuote,
    currentQuote,
    selectedCategory,
    setSelectedCategory,
    getRandomQuote
  };
};
