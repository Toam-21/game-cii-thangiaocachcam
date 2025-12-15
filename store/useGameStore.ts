import { create } from 'zustand';
import { WordSet, GameHistory, GameState, GAME_RULES } from '@/types/game';
import wordSetsData from '@/data/wordSets.json';
import {
  saveGameState,
  loadGameState,
  saveGameHistory,
  loadGameHistory,
  saveWordSets,
  loadWordSets,
  clearGameState,
  isStorageAvailable,
} from './persistStorage';

interface GameStore extends GameState {
  // Actions
  selectWordSet: (setId: number) => void;
  setTeamName: (name: string) => void;
  startGame: () => void;
  completeWord: () => void;
  skipWord: () => void;
  violateWord: () => void;
  resetAllSets: () => void;
  resetWordSet: (setId: number) => void;
  endGame: () => void;
  tickTimer: () => void;
  closeTeamModal: () => void;
  closeEndGame: () => void;
  toggleAdmin: () => void;
  updateScore: (historyId: string, newScore: number) => void;
  resetGame: () => void;
  resetAllData: () => void;
  login: () => void;
  logout: () => void;
  setAuthenticated: (value: boolean) => void;
  // Round management
  completeRound1: () => void;
  startRound2: (teamName: string) => void;
  closeRound1CompleteModal: () => void;
  closeRound2TeamModal: () => void;
  // Settings
  setBackgroundMusicEnabled: (enabled: boolean) => void;
  setGameMusicEnabled: (enabled: boolean) => void;
}

// Load persisted data on initialization
const loadInitialState = (): GameState => {
  const defaultState: GameState = {
    currentSet: null,
    currentTeam: '',
    currentWordIndex: 0,
    score: 0,
    timeLeft: GAME_RULES.maxTime,
    isPlaying: false,
    startTime: null,
    skippedWords: [],
    skippedWordIndex: 0,
    isReplayingSkipped: false,
    // Round management
    currentRound: 1,
    round1Completed: false,
    top3Round1: [],
    round2Queue: [],
    currentRound2Team: null,
    wordSets: wordSetsData as WordSet[],
    gameHistory: [],
    showTeamModal: false,
    showEndGame: false,
    showRound1CompleteModal: false,
    showRound2TeamModal: false,
    isAdmin: false,
    isAuthenticated: false,
    backgroundMusicEnabled: true,
    gameMusicEnabled: true,
  };

  if (!isStorageAvailable()) {
    return defaultState;
  }

  // Load word sets (preserve active/disabled state)
  const savedWordSets = loadWordSets();
  if (savedWordSets && savedWordSets.length > 0) {
    defaultState.wordSets = savedWordSets;
  }

  // Load game history
  const savedHistory = loadGameHistory();
  if (savedHistory && savedHistory.length > 0) {
    defaultState.gameHistory = savedHistory;
  }

  // Load authentication state
  if (isStorageAvailable()) {
    const savedAuth = localStorage.getItem('telepathy-auth');
    defaultState.isAuthenticated = savedAuth === 'true';
    
    // Load settings
    const savedBgMusic = localStorage.getItem('telepathy-bg-music');
    defaultState.backgroundMusicEnabled = savedBgMusic !== 'false'; // Default true
    
    const savedGameMusic = localStorage.getItem('telepathy-game-music');
    defaultState.gameMusicEnabled = savedGameMusic !== 'false'; // Default true
  } else {
    defaultState.backgroundMusicEnabled = true;
    defaultState.gameMusicEnabled = true;
  }

  // Load current game state (only if game was in progress)
  const savedState = loadGameState();
  if (savedState) {
    // Restore round management state
    if (savedState.currentRound !== undefined) {
      defaultState.currentRound = savedState.currentRound;
    }
    if (savedState.round1Completed !== undefined) {
      defaultState.round1Completed = savedState.round1Completed;
    }
    if (savedState.top3Round1) {
      defaultState.top3Round1 = savedState.top3Round1;
    }
    if (savedState.round2Queue) {
      defaultState.round2Queue = savedState.round2Queue;
    }
    if (savedState.currentRound2Team !== undefined) {
      defaultState.currentRound2Team = savedState.currentRound2Team;
    }
    
    if (savedState.isPlaying && savedState.currentSet) {
      // Restore game state
      defaultState.currentSet = savedState.currentSet;
      defaultState.currentTeam = savedState.currentTeam || '';
      defaultState.currentWordIndex = savedState.currentWordIndex || 0;
      defaultState.score = savedState.score || 0;
      defaultState.skippedWords = savedState.skippedWords || [];
      defaultState.skippedWordIndex = savedState.skippedWordIndex || 0;
      defaultState.isReplayingSkipped = savedState.isReplayingSkipped || false;
      
      // Recalculate time left based on elapsed time
      if (savedState.startTime) {
        const elapsed = Math.floor((Date.now() - savedState.startTime) / 1000);
        defaultState.timeLeft = Math.max(0, GAME_RULES.maxTime - elapsed);
        defaultState.startTime = savedState.startTime;
        defaultState.isPlaying = defaultState.timeLeft > 0;
      }
    }
  }

  return defaultState;
};

const initialState: GameState = loadInitialState();

export const useGameStore = create<GameStore>((set, get) => {
  // Helper to auto-save state (defined inside create to access get)
  const autoSave = (state: Partial<GameState>) => {
    if (isStorageAvailable()) {
      const currentState = get();
      
      // Save game state if playing
      if (state.isPlaying !== undefined || currentState.isPlaying) {
        saveGameState({ ...currentState, ...state });
      }
      
      // Save word sets
      if (state.wordSets) {
        saveWordSets(state.wordSets);
      }
      
      // Save history
      if (state.gameHistory) {
        saveGameHistory(state.gameHistory);
      } else if (currentState.gameHistory.length > 0) {
        saveGameHistory(currentState.gameHistory);
      }
    }
  };

  return {
    ...initialState,

  selectWordSet: (setId: number) => {
    const state = get();
    const wordSet = state.wordSets.find((set) => set.id === setId);
    if (wordSet && wordSet.isActive) {
      // Chỉ cho phép chọn word set theo round hiện tại
      if (state.currentRound === 1 && wordSet.round === 1) {
        set({ currentSet: wordSet, showTeamModal: true });
      } else if (state.currentRound === 2 && wordSet.round === 2) {
        // Vòng 2: hiển thị modal chọn đội từ queue
        if (state.round1Completed && state.round2Queue.length > 0) {
          set({ currentSet: wordSet, showRound2TeamModal: true });
        }
      }
    }
  },

  setTeamName: (name: string) => {
    set({ currentTeam: name });
  },

  startGame: () => {
    const state = get();
    if (!state.currentSet || !state.currentTeam) return;

    const newState = {
      isPlaying: true,
      showTeamModal: false,
      currentWordIndex: 0,
      score: 0,
      timeLeft: GAME_RULES.maxTime,
      startTime: Date.now(),
      showEndGame: false,
      skippedWords: [],
      skippedWordIndex: 0,
      isReplayingSkipped: false,
    };
    
    set(newState);
    autoSave(newState);
  },

  completeWord: () => {
    const state = get();
    if (!state.isPlaying || !state.currentSet) return;

    const currentIndex = state.currentWordIndex;
    const actualWordIndex = state.isReplayingSkipped
      ? state.skippedWords[state.skippedWordIndex]
      : currentIndex;

    // Remove from skipped words if it was skipped
    const updatedSkippedWords = state.skippedWords.filter(idx => idx !== actualWordIndex);
    
    // Score = number of correctly guessed words
    const newScore = state.score + 1;

    if (state.isReplayingSkipped) {
      // In replay mode, move to next skipped word
      const newSkippedIndex = state.skippedWordIndex + 1;
      
      if (newSkippedIndex >= updatedSkippedWords.length) {
        // No more skipped words - all words completed, end game immediately
        set({
          score: newScore,
        });
        get().endGame();
        return;
      }

      const newState = {
        score: newScore,
        skippedWords: updatedSkippedWords,
        skippedWordIndex: newSkippedIndex,
        currentWordIndex: updatedSkippedWords[newSkippedIndex],
      };
      set(newState);
      autoSave(newState);
    } else {
      // First round, move to next word
      const newIndex = currentIndex + 1;
      
      if (newIndex >= state.currentSet.words.length) {
        // Finished first round, check if there are skipped words
        if (updatedSkippedWords.length > 0) {
          // Start replaying skipped words
          set({
            score: newScore,
            skippedWords: updatedSkippedWords,
            skippedWordIndex: 0,
            isReplayingSkipped: true,
            currentWordIndex: updatedSkippedWords[0],
          });
        } else {
          // No skipped words - all words completed, end game immediately
          set({
            score: newScore,
          });
          get().endGame();
        }
        return;
      }

      const newState = {
        score: newScore,
        currentWordIndex: newIndex,
        skippedWords: updatedSkippedWords,
      };
      set(newState);
      autoSave(newState);
    }
  },

  skipWord: () => {
    const state = get();
    if (!state.isPlaying || !state.currentSet) return;

    const currentIndex = state.currentWordIndex;
    const actualWordIndex = state.isReplayingSkipped
      ? state.skippedWords[state.skippedWordIndex]
      : currentIndex;

    // Add to skipped words if not already there
    const updatedSkippedWords = [...state.skippedWords];
    if (!updatedSkippedWords.includes(actualWordIndex)) {
      updatedSkippedWords.push(actualWordIndex);
    }

    if (state.isReplayingSkipped) {
      // In replay mode, move to next skipped word
      const newSkippedIndex = state.skippedWordIndex + 1;
      
      if (newSkippedIndex >= updatedSkippedWords.length) {
        // No more skipped words - all words completed, end game immediately
        get().endGame();
        return;
      }

      const newState = {
        skippedWords: updatedSkippedWords,
        skippedWordIndex: newSkippedIndex,
        currentWordIndex: updatedSkippedWords[newSkippedIndex],
      };
      set(newState);
      autoSave(newState);
    } else {
      // First round, move to next word
      const newIndex = currentIndex + 1;
      
      if (newIndex >= state.currentSet.words.length) {
        // Finished first round, start replaying skipped words
        if (updatedSkippedWords.length > 0) {
          set({
            skippedWords: updatedSkippedWords,
            skippedWordIndex: 0,
            isReplayingSkipped: true,
            currentWordIndex: updatedSkippedWords[0],
          });
        } else {
          // No skipped words - all words completed, end game immediately
          get().endGame();
        }
        return;
      }

      const newState = {
        currentWordIndex: newIndex,
        skippedWords: updatedSkippedWords,
      };
      set(newState);
      autoSave(newState);
    }
  },

  violateWord: () => {
    const state = get();
    if (!state.isPlaying || !state.currentSet) return;

    const currentIndex = state.currentWordIndex;
    
    // Vi phạm: không tính điểm, không thêm vào skippedWords, chuyển sang từ tiếp theo
    if (state.isReplayingSkipped) {
      // Trong chế độ replay, chuyển sang từ skipped tiếp theo
      const newSkippedIndex = state.skippedWordIndex + 1;
      
      if (newSkippedIndex >= state.skippedWords.length) {
        // Không còn từ skipped nào, kết thúc game
        get().endGame();
        return;
      }

      const newState = {
        skippedWordIndex: newSkippedIndex,
        currentWordIndex: state.skippedWords[newSkippedIndex],
      };
      set(newState);
      autoSave(newState);
    } else {
      // Chế độ bình thường, chuyển sang từ tiếp theo
      const newIndex = currentIndex + 1;
      
      if (newIndex >= state.currentSet.words.length) {
        // Hết từ, kiểm tra có từ skipped không
        if (state.skippedWords.length > 0) {
          // Có từ skipped, chuyển sang chế độ replay
          set({
            skippedWordIndex: 0,
            isReplayingSkipped: true,
            currentWordIndex: state.skippedWords[0],
          });
        } else {
          // Không có từ skipped, kết thúc game
          get().endGame();
        }
        return;
      }

      const newState = {
        currentWordIndex: newIndex,
      };
      set(newState);
      autoSave(newState);
    }
  },

  tickTimer: () => {
    const state = get();
    if (!state.isPlaying) return;

    const newTimeLeft = state.timeLeft - 1;

    if (newTimeLeft <= 0) {
      get().endGame();
      return;
    }

    set({ timeLeft: newTimeLeft });
    // Auto-save every 5 seconds during gameplay
    if (newTimeLeft % 5 === 0) {
      autoSave({ timeLeft: newTimeLeft });
    }
  },

  endGame: () => {
    const state = get();
    if (!state.currentSet) return;

    const timeElapsed = state.startTime 
      ? Math.floor((Date.now() - state.startTime) / 1000)
      : GAME_RULES.maxTime;
    
    const timeCompleted = Math.min(timeElapsed, GAME_RULES.maxTime);

    // Score = number of correctly guessed words (no time bonus)
    const finalScore = state.score;

    // Create history entry
    const historyEntry: GameHistory = {
      id: Date.now().toString(),
      teamName: state.currentTeam,
      wordSetId: state.currentSet.id,
      wordSetName: state.currentSet.name,
      score: finalScore, // Score = number of correctly guessed words
      wordsGuessed: finalScore, // wordsGuessed = score (same value)
      timeCompleted,
      completedAt: new Date().toISOString(),
      round: state.currentRound, // Thêm round vào history
    };

    // Auto-disable word set
    const updatedWordSets = state.wordSets.map((set) =>
      set.id === state.currentSet!.id
        ? { ...set, isActive: false, playedAt: new Date().toISOString() }
        : set
    );

    const updatedHistory = [historyEntry, ...state.gameHistory];
    
    // Nếu là vòng 1, kiểm tra xem có đủ đội để hiển thị modal kết thúc vòng 1 không
    let showRound1Complete = false;
    let calculatedTop3: GameHistory[] = [];
    
    if (state.currentRound === 1) {
      const round1History = updatedHistory.filter(h => h.round === 1);
      const round1Count = round1History.length;
      
      if (round1Count >= 3 && !state.round1Completed) {
        showRound1Complete = true;
        
        // Tính top 3 ngay lập tức để hiển thị trong modal
        const sortedRound1 = [...round1History].sort((a, b) => {
          if (b.wordsGuessed !== a.wordsGuessed) {
            return b.wordsGuessed - a.wordsGuessed;
          }
          return a.timeCompleted - b.timeCompleted;
        });
        
        calculatedTop3 = sortedRound1.slice(0, 3);
      }
    }
    
    // Kiểm tra nếu là vòng 2, xem có phải đội cuối cùng không
    let shouldShowDashboard = false;
    if (state.currentRound === 2 && state.round1Completed && state.round2Queue.length > 0) {
      const round2History = updatedHistory.filter(h => h.round === 2);
      const allTeamsPlayed = state.round2Queue.every(team => 
        round2History.some(h => h.teamName === team)
      );
      
      // Nếu tất cả đội đã chơi xong vòng 2
      if (allTeamsPlayed && round2History.length === state.round2Queue.length) {
        shouldShowDashboard = true;
      }
    }
    
    const newState = {
      isPlaying: false,
      showEndGame: true,
      showRound1CompleteModal: showRound1Complete,
      top3Round1: calculatedTop3.length > 0 ? calculatedTop3 : state.top3Round1,
      wordSets: updatedWordSets,
      gameHistory: updatedHistory,
    };
    
    set(newState);
    autoSave(newState);
    
    // Tự động mở Dashboard sau khi đóng EndGame modal nếu là đội cuối cùng vòng 2
    if (shouldShowDashboard) {
      // Trigger confetti lớn khi hoàn thành vòng 2
      if (typeof window !== 'undefined') {
        window.dispatchEvent(new CustomEvent('trigger-confetti', { detail: { type: 'fireworks' } }));
      }
      
      // Sử dụng setTimeout để đợi EndGame modal đóng
      setTimeout(() => {
        // Dispatch event để Dashboard tự mở
        window.dispatchEvent(new CustomEvent('show-dashboard'));
      }, 2000);
    }
    
    // Clear current game state after saving history
    if (isStorageAvailable()) {
      setTimeout(() => {
        const currentState = get();
        saveGameState({
          ...currentState,
          isPlaying: false,
          currentSet: null,
          currentTeam: '',
          currentWordIndex: 0,
          score: 0,
          skippedWords: [],
        });
      }, 1000);
    }
  },

  resetAllSets: () => {
    const wordSets = get().wordSets.map((set) => ({
      ...set,
      isActive: true,
      playedAt: null,
    }));
    set({ wordSets });
    autoSave({ wordSets });
  },

  resetWordSet: (setId: number) => {
    const wordSets = get().wordSets.map((set) =>
      set.id === setId
        ? { ...set, isActive: true, playedAt: null }
        : set
    );
    set({ wordSets });
    autoSave({ wordSets });
  },

  closeTeamModal: () => {
    set({ showTeamModal: false, currentSet: null, currentTeam: '' });
  },

  closeEndGame: () => {
    set({ showEndGame: false });
    // Nếu là vòng 2 và đã chơi xong, reset currentRound2Team
    const state = get();
    if (state.currentRound === 2 && state.currentRound2Team) {
      // Kiểm tra xem đội này đã chơi xong chưa
      const teamPlayed = state.gameHistory.some(
        h => h.round === 2 && h.teamName === state.currentRound2Team
      );
      if (teamPlayed) {
        set({ currentRound2Team: null });
      }
    }
  },

  toggleAdmin: () => {
    set((state) => ({ isAdmin: !state.isAdmin }));
  },

  updateScore: (historyId: string, newScore: number) => {
    const history = get().gameHistory.map((entry) =>
      entry.id === historyId ? { ...entry, score: newScore } : entry
    );
    set({ gameHistory: history });
    autoSave({ gameHistory: history });
  },

  resetGame: () => {
    set({
      currentSet: null,
      currentTeam: '',
      currentWordIndex: 0,
      score: 0,
      timeLeft: GAME_RULES.maxTime,
      isPlaying: false,
      startTime: null,
      showEndGame: false,
      showTeamModal: false,
      skippedWords: [],
      skippedWordIndex: 0,
      isReplayingSkipped: false,
      currentRound2Team: null,
    });
  },

  resetAllData: () => {
    // Clear all localStorage
    clearGameState();
    
    // Reset to initial state
    const resetState: GameState = {
      currentSet: null,
      currentTeam: '',
      currentWordIndex: 0,
      score: 0,
      timeLeft: GAME_RULES.maxTime,
      isPlaying: false,
      startTime: null,
      skippedWords: [],
      skippedWordIndex: 0,
      isReplayingSkipped: false,
      currentRound: 1,
      round1Completed: false,
      top3Round1: [],
      round2Queue: [],
      currentRound2Team: null,
      wordSets: wordSetsData as WordSet[],
      gameHistory: [],
      showTeamModal: false,
      showEndGame: false,
      showRound1CompleteModal: false,
      showRound2TeamModal: false,
      isAdmin: false,
      isAuthenticated: true, // Keep authentication state when resetting data
      backgroundMusicEnabled: true,
      gameMusicEnabled: true,
    };
    
    set(resetState);
    
    // Save reset state
    if (isStorageAvailable()) {
      saveWordSets(resetState.wordSets);
      saveGameHistory([]);
      saveGameState({
        ...resetState,
        isPlaying: false,
      });
    }
  },

  login: () => {
    set({ isAuthenticated: true });
    if (isStorageAvailable()) {
      localStorage.setItem('telepathy-auth', 'true');
    }
  },

  logout: () => {
    set({ isAuthenticated: false, isAdmin: false });
    if (isStorageAvailable()) {
      localStorage.removeItem('telepathy-auth');
    }
  },

  setAuthenticated: (value: boolean) => {
    set({ isAuthenticated: value });
  },

  // Round management actions
  completeRound1: () => {
    const state = get();
    
    // Lấy tất cả kết quả vòng 1
    const round1History = state.gameHistory.filter(h => h.round === 1);
    
    // Sắp xếp: nhiều từ đoán nhất, rồi thời gian ít nhất
    const sortedRound1 = [...round1History].sort((a, b) => {
      if (b.wordsGuessed !== a.wordsGuessed) {
        return b.wordsGuessed - a.wordsGuessed;
      }
      return a.timeCompleted - b.timeCompleted;
    });
    
    // Lấy top 3
    const top3 = sortedRound1.slice(0, 3);
    
    // Tạo queue vòng 2: hạng 3 → hạng 2 → hạng 1
    const round2Queue = top3.map(h => h.teamName).reverse();
    
    set({
      round1Completed: true,
      top3Round1: top3,
      round2Queue,
      showRound1CompleteModal: false,
      currentRound: 2,
    });
    
    autoSave({
      round1Completed: true,
      top3Round1: top3,
      round2Queue,
      currentRound: 2,
    });
  },

  startRound2: (teamName: string) => {
    const state = get();
    if (state.currentRound !== 2 || !state.round1Completed) return;
    
    // Kiểm tra xem đội này có trong queue không
    const teamIndex = state.round2Queue.indexOf(teamName);
    if (teamIndex === -1) {
      // Đội không có trong queue
      return;
    }
    
    // Kiểm tra xem đội này đã chơi chưa
    const teamAlreadyPlayed = state.gameHistory.some(
      h => h.round === 2 && h.teamName === teamName
    );
    if (teamAlreadyPlayed) {
      // Đội này đã chơi rồi
      return;
    }
    
    // Sử dụng currentSet đã được chọn từ selectWordSet
    if (!state.currentSet) {
      return;
    }
    
    set({
      currentTeam: teamName,
      currentRound2Team: teamName,
      showRound2TeamModal: false,
    });
    
    // Tự động bắt đầu game
    get().startGame();
  },

  closeRound1CompleteModal: () => {
    set({ showRound1CompleteModal: false });
  },

  closeRound2TeamModal: () => {
    set({ showRound2TeamModal: false, currentSet: null });
  },

  // Settings actions
  setBackgroundMusicEnabled: (enabled: boolean) => {
    set({ backgroundMusicEnabled: enabled });
    if (isStorageAvailable()) {
      localStorage.setItem('telepathy-bg-music', enabled.toString());
    }
  },

  setGameMusicEnabled: (enabled: boolean) => {
    set({ gameMusicEnabled: enabled });
    if (isStorageAvailable()) {
      localStorage.setItem('telepathy-game-music', enabled.toString());
    }
  },
  };
});
