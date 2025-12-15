/**
 * Persistence layer for game state
 * Saves game state to localStorage for recovery
 */

import { GameState } from '@/types/game';

const STORAGE_KEYS = {
  GAME_STATE: 'telepathy-game-state',
  GAME_HISTORY: 'telepathy-game-history',
  WORD_SETS: 'telepathy-word-sets',
} as const;

export interface PersistedGameState {
  // Current game state (only save if game is in progress)
  currentSet: GameState['currentSet'];
  currentTeam: string;
  currentWordIndex: number;
  score: number;
  timeLeft: number;
  isPlaying: boolean;
  startTime: number | null;
  skippedWords: number[];
  skippedWordIndex: number;
  isReplayingSkipped: boolean;
  
  // Round management
  currentRound?: GameState['currentRound'];
  round1Completed?: GameState['round1Completed'];
  top3Round1?: GameState['top3Round1'];
  round2Queue?: GameState['round2Queue'];
  currentRound2Team?: GameState['currentRound2Team'];
  
  // Word sets state
  wordSets: GameState['wordSets'];
  
  // Last saved timestamp
  lastSaved: number;
}

/**
 * Save game state to localStorage
 */
export const saveGameState = (state: Partial<GameState>): void => {
  try {
    const persistedState: PersistedGameState = {
      currentSet: state.currentSet || null,
      currentTeam: state.currentTeam || '',
      currentWordIndex: state.currentWordIndex || 0,
      score: state.score || 0,
      timeLeft: state.timeLeft || 90,
      isPlaying: state.isPlaying || false,
      startTime: state.startTime || null,
      skippedWords: state.skippedWords || [],
      skippedWordIndex: state.skippedWordIndex || 0,
      isReplayingSkipped: state.isReplayingSkipped || false,
      currentRound: state.currentRound,
      round1Completed: state.round1Completed,
      top3Round1: state.top3Round1,
      round2Queue: state.round2Queue,
      currentRound2Team: state.currentRound2Team,
      wordSets: state.wordSets || [],
      lastSaved: Date.now(),
    };

    localStorage.setItem(STORAGE_KEYS.GAME_STATE, JSON.stringify(persistedState));
  } catch (error) {
    console.error('Failed to save game state:', error);
    // Silently fail - don't break the game
  }
};

/**
 * Load game state from localStorage
 */
export const loadGameState = (): Partial<PersistedGameState> | null => {
  try {
    const saved = localStorage.getItem(STORAGE_KEYS.GAME_STATE);
    if (!saved) return null;

    const parsed = JSON.parse(saved) as PersistedGameState;
    
    // Check if saved state is too old (more than 24 hours)
    const now = Date.now();
    const hoursSinceSave = (now - parsed.lastSaved) / (1000 * 60 * 60);
    if (hoursSinceSave > 24) {
      // Clear old state
      clearGameState();
      return null;
    }

    return parsed;
  } catch (error) {
    console.error('Failed to load game state:', error);
    return null;
  }
};

/**
 * Save game history to localStorage
 */
export const saveGameHistory = (history: GameState['gameHistory']): void => {
  try {
    localStorage.setItem(STORAGE_KEYS.GAME_HISTORY, JSON.stringify(history));
  } catch (error) {
    console.error('Failed to save game history:', error);
  }
};

/**
 * Load game history from localStorage
 */
export const loadGameHistory = (): GameState['gameHistory'] => {
  try {
    const saved = localStorage.getItem(STORAGE_KEYS.GAME_HISTORY);
    if (!saved) return [];
    return JSON.parse(saved) as GameState['gameHistory'];
  } catch (error) {
    console.error('Failed to load game history:', error);
    return [];
  }
};

/**
 * Save word sets state to localStorage
 */
export const saveWordSets = (wordSets: GameState['wordSets']): void => {
  try {
    localStorage.setItem(STORAGE_KEYS.WORD_SETS, JSON.stringify(wordSets));
  } catch (error) {
    console.error('Failed to save word sets:', error);
  }
};

/**
 * Load word sets state from localStorage
 */
export const loadWordSets = (): GameState['wordSets'] | null => {
  try {
    const saved = localStorage.getItem(STORAGE_KEYS.WORD_SETS);
    if (!saved) return null;
    return JSON.parse(saved) as GameState['wordSets'];
  } catch (error) {
    console.error('Failed to load word sets:', error);
    return null;
  }
};

/**
 * Clear all saved game data
 */
export const clearGameState = (): void => {
  try {
    localStorage.removeItem(STORAGE_KEYS.GAME_STATE);
    localStorage.removeItem(STORAGE_KEYS.GAME_HISTORY);
    localStorage.removeItem(STORAGE_KEYS.WORD_SETS);
  } catch (error) {
    console.error('Failed to clear game state:', error);
  }
};

/**
 * Check if localStorage is available
 */
export const isStorageAvailable = (): boolean => {
  try {
    const test = '__storage_test__';
    localStorage.setItem(test, test);
    localStorage.removeItem(test);
    return true;
  } catch {
    return false;
  }
};

