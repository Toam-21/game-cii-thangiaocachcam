'use client';

import { useEffect, useRef, useState, useCallback } from 'react';
import { Howl } from 'howler';
import { useGameStore } from '@/store/useGameStore';

// Free royalty-free music URLs (you can replace with your own files)
// Option 1: Use online free music (requires internet)
const onlineMusicList: string[] = [
  // Example: Free music from various sources
  // You can add URLs from: freesound.org, pixabay.com/music, etc.
];

// Option 2: Local music files (put in public/music/ folder)
const localMusicList: string[] = [
  '/music/game-music-teste-1-204326.mp3',
  '/music/play-time-fun-upbeat-gaming-birthday-music-259703.mp3',
  '/music/retro-arcade-game-music-297305.mp3',
];

// Combine both lists (prioritize local files)
const musicList = [...localMusicList, ...onlineMusicList];

export default function MusicPlayer() {
  const { isPlaying, backgroundMusicEnabled, gameMusicEnabled } = useGameStore();
  const [currentGameMusic, setCurrentGameMusic] = useState<Howl | null>(null);
  const [currentBackgroundMusic, setCurrentBackgroundMusic] = useState<Howl | null>(null);
  const gameMusicRef = useRef<Howl | null>(null);
  const backgroundMusicRef = useRef<Howl | null>(null);

  // Helper function to try playing music with fallback
  const tryPlayMusic = useCallback((
    path: string, 
    triedPaths: string[] = [],
    musicRef: React.MutableRefObject<Howl | null>,
    setMusic: (music: Howl | null) => void,
    volume: number = 0.3
  ): void => {
    if (triedPaths.length >= musicList.length) {
      console.log('All music files failed to load');
      return;
    }

    try {
      const sound = new Howl({
        src: [path],
        loop: true,
        volume,
        onload: () => {
          const duration = sound.duration();
          console.log(`Playing: ${path} (${Math.floor(duration)}s)`);
        },
        onloaderror: () => {
          console.log('Music file not found:', path);
          const currentIndex = musicList.indexOf(path);
          const nextIndex = (currentIndex + 1) % musicList.length;
          const nextPath = musicList[nextIndex];
          
          if (!triedPaths.includes(nextPath)) {
            triedPaths.push(path);
            setTimeout(() => {
              tryPlayMusic(nextPath, triedPaths, musicRef, setMusic, volume);
            }, 100);
          }
        },
      });

      sound.play();
      musicRef.current = sound;
      setMusic(sound);
    } catch (error) {
      console.log('Music initialization failed:', error);
    }
  }, []);

  // Background music (plays when not playing game)
  useEffect(() => {
    if (!isPlaying && backgroundMusicEnabled && !backgroundMusicRef.current) {
      // Select random music for background
      const randomIndex = Math.floor(Math.random() * musicList.length);
      const musicPath = musicList[randomIndex];
      tryPlayMusic(musicPath, [], backgroundMusicRef, setCurrentBackgroundMusic, 0.2);
    } else if ((isPlaying || !backgroundMusicEnabled) && backgroundMusicRef.current) {
      backgroundMusicRef.current.stop();
      backgroundMusicRef.current = null;
      setCurrentBackgroundMusic(null);
    }

    return () => {
      if (backgroundMusicRef.current) {
        backgroundMusicRef.current.stop();
        backgroundMusicRef.current = null;
      }
    };
  }, [isPlaying, backgroundMusicEnabled, tryPlayMusic]);

  // Game music (plays when playing game)
  useEffect(() => {
    if (isPlaying && gameMusicEnabled && !gameMusicRef.current) {
      // Select random music for game
      const randomIndex = Math.floor(Math.random() * musicList.length);
      const musicPath = musicList[randomIndex];
      tryPlayMusic(musicPath, [], gameMusicRef, setCurrentGameMusic, 0.3);
    } else if ((!isPlaying || !gameMusicEnabled) && gameMusicRef.current) {
      gameMusicRef.current.stop();
      gameMusicRef.current = null;
      setCurrentGameMusic(null);
    }

    return () => {
      if (gameMusicRef.current) {
        gameMusicRef.current.stop();
        gameMusicRef.current = null;
      }
    };
  }, [isPlaying, gameMusicEnabled, tryPlayMusic]);

  return null; // This component doesn't render anything
}
