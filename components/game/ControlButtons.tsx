'use client';

import { motion } from 'framer-motion';
import { useGameStore } from '@/store/useGameStore';
import { Howl } from 'howler';

const playSound = (soundPath: string) => {
  try {
    const sound = new Howl({
      src: [soundPath],
      volume: 0.5,
      onloaderror: () => {
        // Silently fail if sound file doesn't exist
      },
    });
    sound.play();
  } catch (error) {
    // Silently fail
  }
};

export default function ControlButtons() {
  const { completeWord, skipWord, violateWord, isPlaying } = useGameStore();

  const handleComplete = () => {
    playSound('/sounds/complete.mp3');
    completeWord();
  };

  const handleSkip = () => {
    playSound('/sounds/skip.mp3');
    skipWord();
  };

  const handleViolate = () => {
    playSound('/sounds/violate.mp3');
    violateWord();
  };

  if (!isPlaying) return null;

  return (
    <div className="flex gap-4 mt-8">
      <motion.button
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        onClick={handleSkip}
        className="flex-1 px-6 py-6 bg-gray-600 hover:bg-gray-700 text-white font-bold text-lg rounded-xl shadow-lg transition-all duration-300 flex items-center justify-center gap-2"
      >
        <span>⏭️</span>
        <span>BỎ QUA</span>
      </motion.button>
      <motion.button
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        onClick={handleViolate}
        className="flex-1 px-6 py-6 bg-red-600 hover:bg-red-700 text-white font-bold text-lg rounded-xl shadow-lg transition-all duration-300 flex items-center justify-center gap-2"
      >
        <span>⚠️</span>
        <span>VI PHẠM</span>
      </motion.button>
      <motion.button
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        onClick={handleComplete}
        className="flex-1 px-6 py-6 bg-green-600 hover:bg-green-700 text-white font-bold text-lg rounded-xl shadow-lg transition-all duration-300 flex items-center justify-center gap-2"
      >
        <span>✅</span>
        <span>HOÀN THÀNH</span>
      </motion.button>
    </div>
  );
}
