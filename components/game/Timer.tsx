'use client';

import { useEffect } from 'react';
import { motion } from 'framer-motion';
import { useGameStore } from '@/store/useGameStore';

export default function Timer() {
  const { timeLeft, isPlaying, tickTimer } = useGameStore();

  useEffect(() => {
    if (!isPlaying) return;

    const interval = setInterval(() => {
      tickTimer();
    }, 1000);

    return () => clearInterval(interval);
  }, [isPlaying, tickTimer]);

  const minutes = Math.floor(timeLeft / 60);
  const seconds = timeLeft % 60;
  const formattedTime = `${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}`;

  const isLowTime = timeLeft <= 30;
  const isCritical = timeLeft <= 10;

  return (
    <motion.div
      animate={{
        scale: isCritical ? [1, 1.1, 1] : 1,
      }}
      transition={{
        duration: 1,
        repeat: isCritical ? Infinity : 0,
      }}
      className={`
        text-4xl font-bold font-mono
        ${isCritical ? 'text-red-600' : isLowTime ? 'text-yellow-600' : 'text-gray-800'}
        drop-shadow-lg
      `}
    >
      ⏱️ {formattedTime}
    </motion.div>
  );
}
