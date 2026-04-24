'use client';

import Link from 'next/link';
import { useState, useEffect } from 'react';

// Données fictives (seront remplacées par Supabase plus tard)
const MOCK_LEADERBOARD = [
  { rank: 1, name: 'NeoCoder_99', xp: 12540, avatar: '🟣' },
  { rank: 2, name: 'PixelDev', xp: 11800, avatar: '🔵' },
  { rank: 3, name: 'ByteRunner', xp: 10250, avatar: '🟢' },
];

export default function Home() {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    setIsVisible(true);
  }, []);

  return (
    <main className="min-h-screen bg-zinc-950 text-zinc-100 overflow-hidden relative">
      {/* Grille gaming subtile en fond */}
      <div className="absolute inset-0 bg-[linear-gradient(rgba(139,92,246,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(139,92,246,0.03)_1px,transparent_1px)] bg-[size:40px_40px]" />
      
      <div className="relative z-10 flex flex-col items-center justify-center px-4 py-16 min-h-screen">
        <div className={`max-w-3xl text-center space-y-6 transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
          
          {/* Badge IA */}
          <div className="inline-flex items-center gap-2 px-3 py-1 bg-zinc-900/80 border border-purple-500/30 rounded-full text-sm text-purple-300 backdrop-blur-sm">
            <span className="w-2 h-2 bg-purple-400 rounded-full animate-pulse" />
            Propulsé par IA • Apprentissage adaptatif
          </div>

          <h1 className="text-4xl sm:text-6xl font-extrabold tracking-tight leading-tight">
            Code. Gagne. <span className="bg-gradient-to-r from-purple-400 via-cyan-400 to-purple-400 bg-clip-text text-transparent">Domine.</span>
          </h1>

          <p className="text-lg text-zinc-400 sm:text-xl max-w-2xl mx-auto">
            Rejoins l'arène où chaque ligne de code te rapproche du podium. 
            Affronte des défis narratifs, progresse avec ton coach IA et montre à tout le monde de quoi tu es capable.
          </p>

          {/* Boutons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center pt-4">
            <Link
              href="/signup"
              className="px-8 py-4 bg-gradient-to-r from-purple-600 to-cyan-600 hover:from-purple-500 hover:to-cyan-500 rounded-xl font-bold text-lg transition-all shadow-[0_0_20px_rgba(139,92,246,0.4)] hover:shadow-[0_0_30px_rgba(139,92,246,0.6)]"
            >
              Rejoindre l'Arène →
            </Link>
            <Link
              href="/leaderboard"
              className="px-8 py-4 border border-zinc-700 hover:border-purple-500/50 hover:bg-zinc-900/50 rounded-xl font-bold text-lg transition-all backdrop-blur-sm"
            >
              Voir le Classement
            </Link>
          </div>
        </div>

        {/* Aperçu Classement */}
        <div className="mt-12 w-full max-w-md bg-zinc-900/60 border border-zinc-800 rounded-2xl p-6 backdrop-blur-md shadow-2xl">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-xl font-bold flex items-center gap-2">🏆 Classement Hebdo</h2>
            <span className="text-xs text-zinc-500 bg-zinc-800 px-2 py-1 rounded">Live</span>
          </div>
          <div className="space-y-3">
            {MOCK_LEADERBOARD.map((player) => (
              <div key={player.rank} className="flex items-center justify-between p-3 bg-zinc-950/50 rounded-lg border border-zinc-800/50 hover:border-purple-500/30 transition">
                <div className="flex items-center gap-3">
                  <span className="text-2xl font-bold text-zinc-500 w-6">#{player.rank}</span>
                  <span className="text-xl">{player.avatar}</span>
                  <span className="font-semibold">{player.name}</span>
                </div>
                <span className="text-purple-400 font-mono font-bold">{player.xp.toLocaleString()} XP</span>
              </div>
            ))}
          </div>
          <p className="mt-4 text-center text-sm text-zinc-500">
            Connecte-toi pour apparaître ici et débloquer des récompenses exclusives.
          </p>
        </div>
      </div>
    </main>
  );
}