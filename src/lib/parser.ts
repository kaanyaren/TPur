import Papa from 'papaparse';
import { Question } from '@/types/game';

interface RawQuestion {
  Kategori: string;
  Soru: string;
  'Doğru Cevap': string;
  '1. Yanlış Cevap': string;
  '2. Yanlış Cevap': string;
  '3. Yanlış Cevap': string;
}

/**
 * Shuffles an array in place using Fisher-Yates.
 */
function shuffleArray<T>(array: T[]): T[] {
  const result = [...array];
  for (let i = result.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [result[i], result[j]] = [result[j], result[i]];
  }
  return result;
}

export async function parseQuestions(fileUrl: string): Promise<Question[]> {
  try {
    const response = await fetch(fileUrl);
    const csvText = await response.text();
    
    return new Promise((resolve, reject) => {
      Papa.parse<RawQuestion>(csvText, {
        header: true,
        delimiter: '|',
        skipEmptyLines: true,
        complete: (results) => {
          const questions: Question[] = results.data.map((row) => ({
            category: row.Kategori,
            question: row.Soru,
            correctAnswer: row['Doğru Cevap'],
            options: shuffleArray([
              row['Doğru Cevap'],
              row['1. Yanlış Cevap'],
              row['2. Yanlış Cevap'],
              row['3. Yanlış Cevap'],
            ]),
          }));
          resolve(questions);
        },
        error: (error: Error) => {
          reject(error);
        },
      });
    });
  } catch (error) {
    console.error(`Failed to parse ${fileUrl}:`, error);
    return [];
  }
}
