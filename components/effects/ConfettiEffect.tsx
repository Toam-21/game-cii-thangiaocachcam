'use client';

import { useEffect, useRef } from 'react';
import confetti from 'canvas-confetti';

interface ConfettiEffectProps {
  trigger: boolean;
  type?: 'default' | 'birthday' | 'celebration' | 'fireworks';
}

export default function ConfettiEffect({ trigger, type = 'default' }: ConfettiEffectProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    if (!trigger) return;

    const duration = 3000;
    const animationEnd = Date.now() + duration;
    const defaults = { startVelocity: 30, spread: 360, ticks: 60, zIndex: 0 };

    function randomInRange(min: number, max: number) {
      return Math.random() * (max - min) + min;
    }

    const interval = setInterval(() => {
      const timeLeft = animationEnd - Date.now();

      if (timeLeft <= 0) {
        return clearInterval(interval);
      }

      const particleCount = 50 * (timeLeft / duration);

      // Birthday celebration - nhiều màu sắc
      if (type === 'birthday') {
        confetti({
          ...defaults,
          particleCount,
          origin: { x: randomInRange(0.1, 0.3), y: Math.random() - 0.2 },
          colors: ['#FFD700', '#FF6B6B', '#4ECDC4', '#45B7D1', '#FFA07A', '#98D8C8', '#F7DC6F', '#BB8FCE'],
        });
        confetti({
          ...defaults,
          particleCount,
          origin: { x: randomInRange(0.7, 0.9), y: Math.random() - 0.2 },
          colors: ['#FFD700', '#FF6B6B', '#4ECDC4', '#45B7D1', '#FFA07A', '#98D8C8', '#F7DC6F', '#BB8FCE'],
        });
      }
      // Celebration - confetti từ trên xuống
      else if (type === 'celebration') {
        confetti({
          ...defaults,
          particleCount,
          origin: { x: randomInRange(0.3, 0.7), y: 0 },
        });
      }
      // Fireworks - nổ từ nhiều điểm
      else if (type === 'fireworks') {
        confetti({
          ...defaults,
          particleCount,
          origin: { x: randomInRange(0.2, 0.8), y: randomInRange(0.2, 0.5) },
          colors: ['#FFD700', '#FF6B6B', '#4ECDC4', '#45B7D1'],
        });
      }
      // Default - confetti từ giữa màn hình
      else {
        confetti({
          ...defaults,
          particleCount,
          origin: { x: 0.5, y: 0.5 },
        });
      }
    }, 250);

    // Cleanup
    return () => {
      clearInterval(interval);
    };
  }, [trigger, type]);

  return null;
}

// Helper function để trigger confetti từ bất kỳ đâu
export const triggerConfetti = (type: 'default' | 'birthday' | 'celebration' | 'fireworks' = 'birthday') => {
  const duration = 3000;
  const animationEnd = Date.now() + duration;
  const defaults = { startVelocity: 30, spread: 360, ticks: 60, zIndex: 9999 };

  function randomInRange(min: number, max: number) {
    return Math.random() * (max - min) + min;
  }

  const interval = setInterval(() => {
    const timeLeft = animationEnd - Date.now();

    if (timeLeft <= 0) {
      return clearInterval(interval);
    }

    const particleCount = 50 * (timeLeft / duration);

    if (type === 'birthday') {
      confetti({
        ...defaults,
        particleCount,
        origin: { x: randomInRange(0.1, 0.3), y: Math.random() - 0.2 },
        colors: ['#FFD700', '#FF6B6B', '#4ECDC4', '#45B7D1', '#FFA07A', '#98D8C8', '#F7DC6F', '#BB8FCE'],
      });
      confetti({
        ...defaults,
        particleCount,
        origin: { x: randomInRange(0.7, 0.9), y: Math.random() - 0.2 },
        colors: ['#FFD700', '#FF6B6B', '#4ECDC4', '#45B7D1', '#FFA07A', '#98D8C8', '#F7DC6F', '#BB8FCE'],
      });
    } else if (type === 'celebration') {
      confetti({
        ...defaults,
        particleCount,
        origin: { x: randomInRange(0.3, 0.7), y: 0 },
      });
    } else if (type === 'fireworks') {
      confetti({
        ...defaults,
        particleCount,
        origin: { x: randomInRange(0.2, 0.8), y: randomInRange(0.2, 0.5) },
        colors: ['#FFD700', '#FF6B6B', '#4ECDC4', '#45B7D1'],
      });
    } else {
      confetti({
        ...defaults,
        particleCount,
        origin: { x: 0.5, y: 0.5 },
      });
    }
  }, 250);
};

