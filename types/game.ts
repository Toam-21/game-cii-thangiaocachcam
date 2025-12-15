export type Round = 1 | 2;
export type WordSetCategory = 'keyword' | 'idiom'; // 'keyword' = từ khóa, 'idiom' = thành ngữ tục ngữ

export interface WordSet {
  id: number;
  name: string;
  icon: string;
  words: string[];
  isActive: boolean;
  playedAt: string | null;
  category: WordSetCategory; // Thêm category để phân biệt
  round: Round; // Vòng nào sử dụng
}

export interface GameHistory {
  id: string;
  teamName: string;
  wordSetId: number;
  wordSetName: string;
  score: number;
  wordsGuessed: number;
  timeCompleted: number; // seconds
  completedAt: string;
  round: Round; // Vòng chơi (1 hoặc 2)
}

export interface GameState {
  // Current game state
  currentSet: WordSet | null;
  currentTeam: string;
  currentWordIndex: number;
  score: number;
  timeLeft: number; // seconds
  isPlaying: boolean;
  startTime: number | null;
  
  // Skip logic - lặp lại các từ đã bỏ qua
  skippedWords: number[]; // Indices of skipped words
  skippedWordIndex: number; // Current index in skippedWords array
  isReplayingSkipped: boolean; // Whether we're replaying skipped words
  
  // Round management
  currentRound: Round; // Vòng hiện tại (1 hoặc 2)
  round1Completed: boolean; // Vòng 1 đã hoàn thành chưa
  top3Round1: GameHistory[]; // Top 3 đội vòng 1
  round2Queue: string[]; // Danh sách đội chơi vòng 2 (theo thứ tự: hạng 3, hạng 2, hạng 1)
  currentRound2Team: string | null; // Đội đang chơi vòng 2
  
  // Word sets
  wordSets: WordSet[];
  
  // History
  gameHistory: GameHistory[];
  
  // UI state
  showTeamModal: boolean;
  showEndGame: boolean;
  showRound1CompleteModal: boolean; // Modal kết thúc vòng 1
  showRound2TeamModal: boolean; // Modal chọn đội vòng 2
  isAdmin: boolean;
  
  // Auth state
  isAuthenticated: boolean;
  
  // Settings
  backgroundMusicEnabled: boolean; // Nhạc nền background
  gameMusicEnabled: boolean; // Nhạc khi chơi game
}

export const GAME_RULES = {
  maxTime: 90, // seconds (1:30)
  maxWords: 10,
  scoring: {
    correct: 1,
    skip: 0,
    timeBonus: 10, // bonus points if completed early
  },
} as const;
