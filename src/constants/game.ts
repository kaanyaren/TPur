import { FlaskConical, Globe, Music, Palette, Trophy, ScrollText } from 'lucide-react';

export const CATEGORIES = [
  {
    id: 'bilim',
    name: 'Bilim',
    color: 'bg-green-500',
    hoverColor: 'hover:bg-green-600',
    borderColor: 'border-green-700',
    icon: FlaskConical,
    file: '/data/trivial_pursuit_bilim.csv',
  },
  {
    id: 'cografya',
    name: 'Coğrafya',
    color: 'bg-blue-500',
    hoverColor: 'hover:bg-blue-600',
    borderColor: 'border-blue-700',
    icon: Globe,
    file: '/data/trivial_pursuit_cografya.csv',
  },
  {
    id: 'eglence',
    name: 'Eğlence',
    color: 'bg-pink-500',
    hoverColor: 'hover:bg-pink-600',
    borderColor: 'border-pink-700',
    icon: Music,
    file: '/data/trivial_pursuit_eglence.csv',
  },
  {
    id: 'sanat',
    name: 'Sanat',
    color: 'bg-[#8B4513]', // Brownish
    hoverColor: 'hover:bg-[#A0522D]',
    borderColor: 'border-[#5D2E0A]',
    icon: Palette,
    file: '/data/trivial_pursuit_sanat.csv',
  },
  {
    id: 'spor',
    name: 'Spor',
    color: 'bg-orange-500',
    hoverColor: 'hover:bg-orange-600',
    borderColor: 'border-orange-700',
    icon: Trophy,
    file: '/data/trivial_pursuit_spor.csv',
  },
  {
    id: 'tarih',
    name: 'Tarih',
    color: 'bg-yellow-500',
    hoverColor: 'hover:bg-yellow-600',
    borderColor: 'border-yellow-700',
    icon: ScrollText,
    file: '/data/trivial_pursuit_tarih.csv',
  },
];

export const UI_TEXT = {
  title: 'Bilgi Yarışması',
  start: 'Oyuna Başla',
  highscore: 'En Yüksek Puanlar',
  score: 'Puan',
  streak: 'Seri',
  gameOver: 'Oyun Bitti!',
  correct: 'Doğru!',
  wrong: 'Yanlış!',
  nextQuestion: 'Sıradaki Soru',
  playAgain: 'Tekrar Oyna',
  enterName: 'Adını Yaz',
  saveScore: 'Kaydet',
};
