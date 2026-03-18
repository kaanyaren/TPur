import { CATEGORIES } from '@/constants/game';
import { Question } from '@/types/game';
import { parseQuestions } from './parser';

class GameStore {
  private questions: Map<string, Question[]> = new Map();
  private loaded: boolean = false;

  async init(): Promise<void> {
    if (this.loaded) return;

    const promises = CATEGORIES.map(async (cat) => {
      const qs = await parseQuestions(cat.file);
      this.questions.set(cat.id, qs);
    });

    await Promise.all(promises);
    this.loaded = true;
    console.log('Game store initialized with all categories.');
  }

  getRandomQuestion(categoryId?: string): Question | null {
    const targetCategoryId = categoryId || CATEGORIES[Math.floor(Math.random() * CATEGORIES.length)].id;
    const categoryQuestions = this.questions.get(targetCategoryId);

    if (!categoryQuestions || categoryQuestions.length === 0) {
      return null;
    }

    const randomIndex = Math.floor(Math.random() * categoryQuestions.length);
    return categoryQuestions[randomIndex];
  }

  isLoaded(): boolean {
    return this.loaded;
  }
}

export const gameStore = new GameStore();
