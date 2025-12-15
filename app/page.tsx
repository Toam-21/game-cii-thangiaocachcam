'use client';

import { useEffect, useState } from 'react';
import { useGameStore } from '@/store/useGameStore';
import Background from '@/components/layout/Background';
import MusicPlayer from '@/components/layout/MusicPlayer';
import WordSetSelector from '@/components/game/WordSetSelector';
import TeamInputModal from '@/components/game/TeamInputModal';
import GameBoard from '@/components/game/GameBoard';
import EndGameModal from '@/components/game/EndGameModal';
import Round1CompleteModal from '@/components/game/Round1CompleteModal';
import Round2TeamSelector from '@/components/game/Round2TeamSelector';
import Dashboard from '@/components/dashboard/Dashboard';
import GameRecovery from '@/components/game/GameRecovery';
import LoginModal from '@/components/auth/LoginModal';
import GuideModal from '@/components/layout/GuideModal';
import SettingsModal from '@/components/layout/SettingsModal';
import { triggerConfetti } from '@/components/effects/ConfettiEffect';

export default function Home() {
  const { isPlaying, isAuthenticated } = useGameStore();
  const [mounted, setMounted] = useState(false);
  const [showGuide, setShowGuide] = useState(false);
  const [showSettings, setShowSettings] = useState(false);
  const [showDashboard, setShowDashboard] = useState(false);

  // Prevent hydration mismatch by only rendering after mount
  useEffect(() => {
    setMounted(true);
    
    // Listen for confetti events
    const handleConfetti = (e: CustomEvent) => {
      triggerConfetti(e.detail?.type || 'birthday');
    };
    
    // Listen for show dashboard events
    const handleShowDashboard = () => {
      setShowDashboard(true);
    };
    
    window.addEventListener('trigger-confetti', handleConfetti as EventListener);
    window.addEventListener('show-dashboard', handleShowDashboard);
    
    return () => {
      window.removeEventListener('trigger-confetti', handleConfetti as EventListener);
      window.removeEventListener('show-dashboard', handleShowDashboard);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  if (!mounted) {
    // Return minimal HTML during SSR to match initial client render
    return (
      <main className="relative min-h-screen overflow-hidden">
        <Background />
      </main>
    );
  }

  return (
    <main className="relative min-h-screen overflow-hidden">
      <Background />
      <MusicPlayer />
      <LoginModal />
      <GuideModal isOpen={showGuide} onClose={() => setShowGuide(false)} />
      <SettingsModal isOpen={showSettings} onClose={() => setShowSettings(false)} />

      {/* Floating Action Buttons */}
      {isAuthenticated && (
        <div className="fixed top-4 right-4 z-40 flex flex-col gap-3">
          <button
            onClick={() => setShowGuide(true)}
            className="px-4 py-3 bg-purple-600 hover:bg-purple-700 text-white font-bold rounded-xl shadow-lg transition-all duration-300 hover:scale-105 flex items-center gap-2"
            title="Hướng dẫn sử dụng"
          >
            <span className="text-xl">📖</span>
            <span className="hidden sm:inline">Hướng dẫn</span>
          </button>
          <button
            onClick={() => setShowSettings(true)}
            className="px-4 py-3 bg-gray-700 hover:bg-gray-600 text-white font-bold rounded-xl shadow-lg transition-all duration-300 hover:scale-105 flex items-center gap-2"
            title="Cài đặt"
          >
            <span className="text-xl">⚙️</span>
            <span className="hidden sm:inline">Cài đặt</span>
          </button>
          <button
            onClick={() => setShowDashboard(!showDashboard)}
            className="px-4 py-3 bg-blue-600 hover:bg-blue-700 text-white font-bold rounded-xl shadow-lg transition-all duration-300 hover:scale-105 flex items-center gap-2"
            title="Xem kết quả"
          >
            <span className="text-xl">📊</span>
            <span className="hidden sm:inline">Kết quả</span>
          </button>
        </div>
      )}

      {isAuthenticated ? (
        <>
          {!isPlaying ? (
            <>
              <WordSetSelector />
              <TeamInputModal />
            </>
          ) : (
            <GameBoard />
          )}

          <EndGameModal />
          <Round1CompleteModal />
          <Round2TeamSelector />
          <Dashboard showDashboard={showDashboard} setShowDashboard={setShowDashboard} />
          <GameRecovery />
        </>
      ) : null}
    </main>
  );
}
