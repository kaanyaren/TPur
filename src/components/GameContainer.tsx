'use client';

import React, { useState, useEffect } from 'react';
import { CATEGORIES, UI_TEXT } from '@/constants/game';
import { Trophy, Loader2 } from 'lucide-react';
import { gameStore } from '@/lib/gameStore';

type GameState = 'MENU' | 'PLAYING' | 'GAMEOVER';

export default function GameContainer() {
  const [gameState, setGameState] = useState<GameState>('MENU');
  const [score, setScore] = useState(0);
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    const initStore = async () => {
      await gameStore.init();
      setIsLoaded(true);
    };
    initStore();
  }, []);

  const startGame = () => {
    if (!isLoaded) return;
    setScore(0);
    setGameState('PLAYING');
  };

  if (!isLoaded) {
    return (
      <div className="flex min-h-screen flex-col items-center justify-center bg-zinc-50 dark:bg-zinc-950">
        <Loader2 className="h-12 w-12 animate-spin text-indigo-600" />
        <p className="mt-4 text-zinc-500 font-medium italic">Sorular yükleniyor...</p>
      </div>
    );
  }

  if (gameState === 'MENU') {
    return (
      <div className="flex min-h-screen flex-col items-center justify-center bg-zinc-50 p-4 text-center dark:bg-zinc-950">
        <div className="mb-12 flex flex-col items-center gap-4">
          <div className="grid grid-cols-3 gap-2">
            {CATEGORIES.map((cat) => (
              <div
                key={cat.id}
                className={`h-8 w-8 rounded-full ${cat.color} shadow-sm transition-transform hover:scale-110`}
              />
            ))}
          </div>
          <h1 className="text-5xl font-black tracking-tight text-zinc-900 dark:text-zinc-50 sm:text-7xl">
            {UI_TEXT.title}
          </h1>
        </div>

        <div className="flex flex-col gap-4 w-full max-w-xs">
          <button
            onClick={startGame}
            className="flex h-16 w-full items-center justify-center rounded-2xl bg-indigo-600 text-xl font-bold text-white shadow-lg transition-all hover:scale-105 hover:bg-indigo-700 active:scale-95"
          >
            {UI_TEXT.start}
          </button>
          
          <button
            className="flex h-16 w-full items-center justify-center gap-2 rounded-2xl border-4 border-indigo-100 bg-white text-xl font-bold text-indigo-600 shadow-md transition-all hover:bg-indigo-50 dark:border-zinc-800 dark:bg-zinc-900 dark:text-indigo-400"
          >
            <Trophy className="h-6 w-6" />
            {UI_TEXT.highscore}
          </button>
        </div>
        
        <div className="mt-16 text-zinc-400 font-medium">
          Yaş 7-10 için özel
        </div>
      </div>
    );
  }

  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-zinc-50 p-4 dark:bg-zinc-950">
      <div className="text-2xl font-bold text-zinc-500">
        Henüz Hazır Değil...
      </div>
      <button 
        onClick={() => setGameState('MENU')}
        className="mt-4 text-indigo-600 font-bold underline"
      >
        Menüye Dön
      </button>
    </div>
  );
}
