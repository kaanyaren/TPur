export interface Highscore {
  name: string;
  score: number;
  date: string;
}

const STORAGE_KEY = 'tpur_kids_highscores';
const MAX_SCORES = 10;

export const highscoreService = {
  getHighscores(): Highscore[] {
    if (typeof window === 'undefined') return [];
    const stored = localStorage.getItem(STORAGE_KEY);
    if (!stored) return [];
    try {
      return JSON.parse(stored);
    } catch (e) {
      console.error('Failed to parse highscores:', e);
      return [];
    }
  },

  saveScore(name: string, score: number): void {
    if (typeof window === 'undefined') return;
    const scores = this.getHighscores();
    const newScore: Highscore = {
      name,
      score,
      date: new Date().toISOString(),
    };

    scores.push(newScore);
    scores.sort((a, b) => b.score - a.score);
    const trimmed = scores.slice(0, MAX_SCORES);
    
    localStorage.setItem(STORAGE_KEY, JSON.stringify(trimmed));
  },

  checkIfHighscore(score: number): boolean {
    if (score === 0) return false;
    const scores = this.getHighscores();
    if (scores.length < MAX_SCORES) return true;
    return score > scores[scores.length - 1].score;
  },
};
