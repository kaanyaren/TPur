'use client';

import React, { useState, useEffect } from 'react';
import { CATEGORIES, UI_TEXT } from '@/constants/game';
import { Trophy, Loader2, ArrowRight, X, Check, AlertCircle } from 'lucide-react';
import { gameStore } from '@/lib/gameStore';
import { highscoreService, Highscore } from '@/lib/highscoreService';
import { Question } from '@/types/game';
import { motion, AnimatePresence } from 'framer-motion';
import confetti from 'canvas-confetti';

type GameState = 'MENU' | 'PLAYING' | 'GAMEOVER' | 'HIGHSCORES';

export default function GameContainer() {
  const [gameState, setGameState] = useState<GameState>('MENU');
  const [score, setScore] = useState(0);
  const [isLoaded, setIsLoaded] = useState(false);
  const [currentQuestion, setCurrentQuestion] = useState<Question | null>(null);
  const [selectedAnswer, setSelectedAnswer] = useState<string | null>(null);
  const [isAnswered, setIsAnswered] = useState(false);
  const [isCorrect, setIsCorrect] = useState(false);
  const [activeCategoryId, setActiveCategoryId] = useState<string | undefined>(undefined);
  const [highscores, setHighscores] = useState<Highscore[]>([]);
  const [playerName, setPlayerName] = useState('');
  const [isHighscoreEligible, setIsHighscoreEligible] = useState(false);
  const [scoreSaved, setScoreSaved] = useState(false);
  const [shake, setShake] = useState(false);

  useEffect(() => {
    const initStore = async () => {
      await gameStore.init();
      setIsLoaded(true);
      setHighscores(highscoreService.getHighscores());
    };
    initStore();
  }, []);

  const startGame = (catId?: string) => {
    if (!isLoaded) return;
    setScore(0);
    setScoreSaved(false);
    setActiveCategoryId(catId);
    setGameState('PLAYING');
    loadNextQuestion(catId);
  };

  const loadNextQuestion = (catId?: string) => {
    const nextQ = gameStore.getRandomQuestion(catId || activeCategoryId);
    setCurrentQuestion(nextQ);
    setSelectedAnswer(null);
    setIsAnswered(false);
    setIsCorrect(false);
  };

  const handleAnswer = (answer: string) => {
    if (isAnswered) return;
    
    const correct = answer === currentQuestion?.correctAnswer;
    setSelectedAnswer(answer);
    setIsAnswered(true);
    setIsCorrect(correct);

    if (correct) {
      setScore(prev => prev + 1);
      confetti({
        particleCount: 100,
        spread: 70,
        origin: { y: 0.6 },
        colors: ['#22c55e', '#ffffff', '#eab308']
      });
    } else {
      setShake(true);
      setTimeout(() => setShake(false), 500);
      setTimeout(() => {
        setIsHighscoreEligible(highscoreService.checkIfHighscore(score));
        setGameState('GAMEOVER');
      }, 1500);
    }
  };

  const saveHighscore = () => {
    if (playerName.trim()) {
      highscoreService.saveScore(playerName, score);
      setHighscores(highscoreService.getHighscores());
      setScoreSaved(true);
      setIsHighscoreEligible(false);
    }
  };

  const getCategoryTheme = () => {
    const cat = CATEGORIES.find(c => c.name === currentQuestion?.category);
    return cat || CATEGORIES[0];
  };

  if (!isLoaded) {
    return (
      <div className="flex min-h-screen flex-col items-center justify-center bg-zinc-50 dark:bg-zinc-950">
        <Loader2 className="h-12 w-12 animate-spin text-indigo-600" />
        <p className="mt-4 text-zinc-500 font-medium italic">Sorular yükleniyor...</p>
      </div>
    );
  }

  return (
    <AnimatePresence mode="wait">
      {gameState === 'MENU' && (
        <motion.div
          key="menu"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95 }}
          className="flex min-h-screen flex-col items-center justify-center bg-zinc-50 p-6 text-center dark:bg-zinc-950"
        >
          <div className="mb-10 flex flex-col items-center gap-4">
            <motion.h1 
              initial={{ scale: 0.8 }}
              animate={{ scale: 1 }}
              transition={{ type: 'spring', damping: 10 }}
              className="text-6xl font-black tracking-tight text-zinc-900 dark:text-zinc-50 sm:text-8xl"
            >
              {UI_TEXT.title}
            </motion.h1>
          </div>

          <div className="mb-8 grid w-full max-w-2xl grid-cols-2 gap-4 sm:grid-cols-3">
            {CATEGORIES.map((cat, idx) => {
              const Icon = cat.icon;
              return (
                <motion.button
                  key={cat.id}
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: idx * 0.05 }}
                  onClick={() => startGame(cat.id)}
                  className={`flex h-24 flex-col items-center justify-center gap-2 rounded-2xl ${cat.color} ${cat.hoverColor} text-white shadow-lg transition-transform hover:scale-105 active:scale-95`}
                >
                  <Icon className="h-6 w-6" />
                  <span className="font-bold">{cat.name}</span>
                </motion.button>
              );
            })}
          </div>

          <div className="flex flex-col gap-4 w-full max-w-xs">
            <button
              onClick={() => startGame()}
              className="group flex h-16 w-full items-center justify-center gap-2 rounded-2xl bg-indigo-600 text-2xl font-black text-white shadow-xl transition-all hover:scale-105 hover:bg-indigo-700 active:scale-95"
            >
              <span>Karışık Oyna</span>
              <ArrowRight className="h-6 w-6 group-hover:translate-x-1 transition-transform" />
            </button>
            
            <button
              onClick={() => setGameState('HIGHSCORES')}
              className="flex h-16 w-full items-center justify-center gap-2 rounded-2xl border-4 border-indigo-100 bg-white text-xl font-bold text-indigo-600 shadow-md transition-all hover:bg-indigo-50 dark:border-zinc-800 dark:bg-zinc-900 dark:text-indigo-400"
            >
              <Trophy className="h-6 w-6" />
              {UI_TEXT.highscore}
            </button>
          </div>
        </motion.div>
      )}

      {gameState === 'HIGHSCORES' && (
        <motion.div
          key="highscores"
          initial={{ opacity: 0, x: 100 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -100 }}
          className="flex min-h-screen flex-col items-center justify-center bg-indigo-50 p-6 dark:bg-zinc-950"
        >
          <div className="w-full max-w-2xl rounded-3xl bg-white p-8 shadow-2xl dark:bg-zinc-900 border-4 border-indigo-100 dark:border-indigo-900/30">
            <div className="flex items-center justify-between mb-8">
              <h2 className="text-4xl font-black text-indigo-600 dark:text-indigo-400 uppercase tracking-tight">
                {UI_TEXT.highscore}
              </h2>
              <button 
                onClick={() => setGameState('MENU')}
                className="p-2 rounded-full bg-zinc-100 hover:bg-zinc-200 dark:bg-zinc-800 dark:hover:bg-zinc-700 transition-colors"
              >
                <X className="h-6 w-6 text-zinc-500" />
              </button>
            </div>

            <div className="space-y-3">
              {highscores.length === 0 ? (
                <div className="py-10 text-center text-zinc-400 font-medium italic">
                  Henüz kayıtlı bir skor yok...
                </div>
              ) : (
                highscores.map((hs, idx) => (
                  <motion.div 
                    key={idx}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: idx * 0.05 }}
                    className="flex items-center justify-between p-4 rounded-2xl bg-zinc-50 dark:bg-zinc-800 border-2 border-zinc-100 dark:border-zinc-700"
                  >
                    <div className="flex items-center gap-4">
                      <div className="flex h-10 w-10 items-center justify-center rounded-full bg-indigo-600 text-white font-black">
                        {idx + 1}
                      </div>
                      <span className="text-2xl font-bold text-zinc-800 dark:text-zinc-200">{hs.name}</span>
                    </div>
                    <span className="text-3xl font-black text-indigo-600 dark:text-indigo-400">{hs.score}</span>
                  </motion.div>
                ))
              )}
            </div>
          </div>
        </motion.div>
      )}

      {gameState === 'PLAYING' && currentQuestion && (
        <motion.div
          key="playing"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className={`flex min-h-screen flex-col items-center p-6 ${getCategoryTheme().color} transition-colors duration-500`}
        >
          <div className="flex w-full max-w-2xl items-center justify-between rounded-full bg-white/20 px-6 py-3 text-white backdrop-blur-sm shadow-sm">
            <div className="flex items-center gap-2 font-bold text-lg">
              {React.createElement(getCategoryTheme().icon, { className: "h-6 w-6" })}
              {getCategoryTheme().name}
            </div>
            <motion.div 
              key={score}
              initial={{ scale: 1.5, color: '#fbbf24' }}
              animate={{ scale: 1, color: '#ffffff' }}
              className="text-xl font-black"
            >
              {UI_TEXT.score}: {score}
            </motion.div>
          </div>

          <motion.div 
            animate={shake ? { x: [-10, 10, -10, 10, 0] } : {}}
            transition={{ duration: 0.4 }}
            className="mt-12 w-full max-w-2xl rounded-3xl bg-white p-8 shadow-2xl dark:bg-zinc-900 border-b-8 border-black/10"
          >
            <h2 className="text-3xl font-bold text-zinc-800 dark:text-zinc-100 leading-tight mb-10 min-h-[120px] flex items-center">
              {currentQuestion.question}
            </h2>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              {currentQuestion.options.map((option, idx) => {
                let btnClass = "border-2 border-zinc-100 bg-zinc-50 text-zinc-700 dark:bg-zinc-800 dark:border-zinc-700 dark:text-zinc-200";
                
                if (isAnswered) {
                  if (option === currentQuestion.correctAnswer) {
                    btnClass = "bg-green-500 text-white border-green-600 scale-[1.02] shadow-green-200";
                  } else if (option === selectedAnswer && !isCorrect) {
                    btnClass = "bg-red-500 text-white border-red-600 shadow-red-200";
                  } else {
                    btnClass = "opacity-50 grayscale bg-zinc-100 dark:bg-zinc-800";
                  }
                } else {
                  btnClass = "hover:border-indigo-300 hover:bg-indigo-50 dark:hover:bg-zinc-700 transition-all active:scale-95 cursor-pointer";
                }

                return (
                  <motion.button
                    key={idx}
                    whileTap={!isAnswered ? { scale: 0.95 } : {}}
                    disabled={isAnswered}
                    onClick={() => handleAnswer(option)}
                    className={`flex min-h-[80px] w-full items-center justify-center rounded-2xl px-4 py-4 text-xl font-bold shadow-sm ${btnClass}`}
                  >
                    <div className="flex items-center gap-3">
                      {isAnswered && option === currentQuestion.correctAnswer && <Check className="h-6 w-6" />}
                      {isAnswered && option === selectedAnswer && !isCorrect && <AlertCircle className="h-6 w-6" />}
                      <span>{option}</span>
                    </div>
                  </motion.button>
                );
              })}
            </div>

            {isAnswered && isCorrect && (
              <motion.button
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                onClick={() => loadNextQuestion()}
                className="mt-10 flex h-16 w-full items-center justify-center gap-2 rounded-2xl bg-zinc-900 text-xl font-black text-white transition-all hover:bg-black active:scale-95 shadow-xl"
              >
                {UI_TEXT.nextQuestion}
                <ArrowRight className="h-6 w-6" />
              </motion.button>
            )}
          </motion.div>
        </motion.div>
      )}

      {gameState === 'GAMEOVER' && (
        <motion.div
          key="gameover"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="flex min-h-screen flex-col items-center justify-center bg-red-600 p-6 text-center text-white overflow-y-auto"
        >
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ type: 'spring', bounce: 0.6 }}
          >
            <Trophy className="h-24 w-24 mb-6 opacity-30 shrink-0" />
          </motion.div>
          <h2 className="text-6xl font-black uppercase mb-4 shrink-0">{UI_TEXT.gameOver}</h2>
          
          <div className="mb-8 rounded-3xl bg-white/20 px-10 py-6 backdrop-blur-md shrink-0 border-2 border-white/20">
            <div className="text-2xl font-bold opacity-80 mb-2 uppercase tracking-widest">{UI_TEXT.score}</div>
            <motion.div 
              initial={{ scale: 0.5 }}
              animate={{ scale: 1 }}
              className="text-8xl font-black"
            >
              {score}
            </motion.div>
          </div>

          {isHighscoreEligible && !scoreSaved ? (
            <motion.div 
              initial={{ y: 50, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              className="mb-8 w-full max-w-sm rounded-3xl bg-white p-6 shadow-2xl dark:bg-zinc-900"
            >
              <h3 className="text-2xl font-black text-zinc-900 dark:text-white mb-4 uppercase">
                YENİ REKOR! 🏆
              </h3>
              <input
                type="text"
                placeholder={UI_TEXT.enterName}
                value={playerName}
                onChange={(e) => setPlayerName(e.target.value)}
                className="mb-4 h-14 w-full rounded-2xl bg-zinc-100 px-4 text-xl font-bold text-zinc-900 outline-none focus:ring-4 focus:ring-indigo-300 dark:bg-zinc-800 dark:text-white dark:focus:ring-indigo-900"
              />
              <button
                onClick={saveHighscore}
                disabled={!playerName.trim()}
                className="flex h-14 w-full items-center justify-center rounded-2xl bg-indigo-600 text-xl font-black text-white shadow-lg transition-all hover:bg-indigo-700 disabled:opacity-50 active:scale-95"
              >
                {UI_TEXT.saveScore}
              </button>
            </motion.div>
          ) : scoreSaved && (
            <motion.div 
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              className="mb-8 font-black text-3xl uppercase text-yellow-300 drop-shadow-lg"
            >
              SKOR KAYDEDİLDİ! 🏆
            </motion.div>
          )}
          
          <div className="flex flex-col gap-4 w-full max-w-xs shrink-0 pb-10">
            <button
              onClick={() => startGame()}
              className="flex h-16 w-full items-center justify-center rounded-2xl bg-white text-xl font-black text-red-600 shadow-xl transition-all hover:scale-105 active:scale-95"
            >
              {UI_TEXT.playAgain}
            </button>
            <button
              onClick={() => setGameState('MENU')}
              className="flex h-16 w-full items-center justify-center rounded-2xl border-4 border-white/40 text-xl font-bold text-white transition-all hover:bg-white/10"
            >
              Menü
            </button>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
