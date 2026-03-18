export const BACKGROUND_GRADIENTS = [
  "from-rose-400 via-fuchsia-500 to-indigo-500",
  "from-blue-400 via-emerald-400 to-green-500",
  "from-violet-400 via-purple-500 to-fuchsia-500",
  "from-amber-300 via-orange-400 to-rose-500",
  "from-cyan-400 via-blue-500 to-indigo-600",
  "from-teal-400 via-emerald-500 to-green-600",
  "from-pink-400 via-rose-500 to-red-500",
];

// Always return a consistent gradient for a given string (e.g. quote ID or date string)
export const getGradientForSeed = (seedString) => {
  let hash = 0;
  for (let i = 0; i < seedString.length; i++) {
    hash = seedString.charCodeAt(i) + ((hash << 5) - hash);
  }
  const index = Math.abs(hash) % BACKGROUND_GRADIENTS.length;
  return BACKGROUND_GRADIENTS[index];
};

// Returns a random gradient from the list
export const getRandomGradient = () => {
  return BACKGROUND_GRADIENTS[Math.floor(Math.random() * BACKGROUND_GRADIENTS.length)];
};
