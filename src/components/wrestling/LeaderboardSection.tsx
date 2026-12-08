import React, { useState } from 'react';
import { LEADERBOARD } from '../../data/wrestlingData';
import { Division } from '../../types/wrestling';
import { Trophy, Medal, Award, Flame, UserCheck, Shield } from 'lucide-react';
import { sound } from '../../utils/sound';

export const LeaderboardSection: React.FC = () => {
  const [selectedDivision, setSelectedDivision] = useState<Division | 'ALL'>('ALL');

  const divisions: { id: Division | 'ALL'; label: string }[] = [
    { id: 'ALL', label: 'OVERALL GLOBAL' },
    { id: 'Heavyweight', label: 'HEAVYWEIGHT' },
    { id: 'Women', label: 'WOMEN’S' },
    { id: 'Cruiserweight', label: 'CRUISERWEIGHT' }
  ];

  const filteredEntries = LEADERBOARD.filter((entry) => {
    if (selectedDivision === 'ALL') return true;
    return entry.division === selectedDivision;
  });

  return (
    <section className="relative py-12 sm:py-20 px-4 sm:px-6 max-w-7xl mx-auto">
      {/* Section Header */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
        <div>
          <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-emerald-400 mb-1">
            <Trophy className="w-4 h-4 text-emerald-400" />
            <span>GLOBAL RANKINGS LADDER</span>
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-black text-white uppercase tracking-tight">
            LEADERBOARD <span className="text-emerald-400">STANDINGS</span>
          </h2>
        </div>

        {/* Division Tab Filters */}
        <div className="flex items-center gap-1.5 overflow-x-auto pb-2 sm:pb-0 scrollbar-none">
          {divisions.map((div) => (
            <button
              key={div.id}
              onClick={() => {
                sound.playFilter();
                setSelectedDivision(div.id);
              }}
              className={`px-3 py-1.5 rounded-xl text-xs font-bold uppercase tracking-wider transition-all shrink-0 ${
                selectedDivision === div.id
                  ? 'bg-emerald-500 text-black shadow-lg shadow-emerald-500/30 font-black'
                  : 'bg-emerald-950/40 text-zinc-400 hover:text-white border border-emerald-500/20'
              }`}
            >
              {div.label}
            </button>
          ))}
        </div>
      </div>

      {/* Transparent Glass Leaderboard Table Container */}
      <div className="glass-panel rounded-3xl border border-emerald-500/30 overflow-hidden shadow-2xl">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse min-w-[650px]">
            <thead>
              <tr className="border-b border-emerald-500/20 bg-emerald-950/30 text-[11px] font-black uppercase tracking-wider text-emerald-400/90">
                <th className="py-4 px-6 text-center w-16">RANK</th>
                <th className="py-4 px-6">SUPERSTAR</th>
                <th className="py-4 px-6 text-center">WINS</th>
                <th className="py-4 px-6 text-center">LOSSES</th>
                <th className="py-4 px-6 text-center">RATING</th>
                <th className="py-4 px-6 text-center">TITLES</th>
                <th className="py-4 px-6 text-right">STREAK</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-emerald-500/10 text-sm">
              {filteredEntries.map((item) => {
                const isUser = Boolean(item.isUser);
                const safeRating = (item.rating ?? 0).toLocaleString();
                const safeWins = (item.wins ?? 0).toLocaleString();
                const safeLosses = (item.losses ?? 0).toLocaleString();
                const safeTitles = (item.championships ?? 0).toLocaleString();

                return (
                  <tr
                    key={item.wrestlerId}
                    className={`transition-colors ${
                      isUser
                        ? 'bg-emerald-900/30 border-l-4 border-l-emerald-400 font-bold'
                        : 'hover:bg-emerald-950/20'
                    }`}
                  >
                    {/* Glowing Rank Number */}
                    <td className="py-4 px-6 text-center">
                      <span
                        className={`inline-flex items-center justify-center w-8 h-8 rounded-xl font-black text-sm ${
                          item.rank === 1
                            ? 'bg-amber-400 text-black shadow-[0_0_15px_rgba(251,191,36,0.6)]'
                            : item.rank === 2
                            ? 'bg-zinc-200 text-black shadow-[0_0_12px_rgba(228,228,231,0.5)]'
                            : item.rank === 3
                            ? 'bg-amber-700 text-white shadow-[0_0_12px_rgba(180,83,9,0.5)]'
                            : 'text-zinc-400 font-mono'
                        }`}
                      >
                        {item.rank}
                      </span>
                    </td>

                    {/* Wrestler Info */}
                    <td className="py-4 px-6">
                      <div className="flex items-center gap-3">
                        <img
                          src={item.avatar}
                          alt={item.wrestlerName}
                          className="w-10 h-10 rounded-xl object-cover border border-emerald-500/40"
                        />
                        <div>
                          <div className="flex items-center gap-2">
                            <span className="font-black text-white uppercase tracking-tight text-sm sm:text-base">
                              {item.wrestlerName}
                            </span>
                            {isUser && (
                              <span className="px-2 py-0.5 rounded text-[10px] font-black uppercase bg-emerald-500 text-black tracking-wider">
                                YOU
                              </span>
                            )}
                          </div>
                          <div className="text-xs text-emerald-400/80 font-medium">
                            {item.nickname}
                          </div>
                        </div>
                      </div>
                    </td>

                    {/* Wins */}
                    <td className="py-4 px-6 text-center font-bold text-emerald-400">
                      {safeWins}
                    </td>

                    {/* Losses */}
                    <td className="py-4 px-6 text-center font-bold text-zinc-400">
                      {safeLosses}
                    </td>

                    {/* MMR Rating */}
                    <td className="py-4 px-6 text-center font-mono font-black text-white text-base">
                      {safeRating}
                    </td>

                    {/* Championships */}
                    <td className="py-4 px-6 text-center">
                      <div className="inline-flex items-center gap-1 font-bold text-amber-400">
                        <Trophy className="w-3.5 h-3.5" />
                        <span>{safeTitles}</span>
                      </div>
                    </td>

                    {/* Streak */}
                    <td className="py-4 px-6 text-right font-mono font-bold">
                      <span
                        className={`px-2 py-1 rounded text-xs ${
                          item.streak.startsWith('W')
                            ? 'bg-emerald-950/80 text-emerald-400 border border-emerald-500/40'
                            : 'bg-red-950/80 text-red-400 border border-red-500/40'
                        }`}
                      >
                        {item.streak}
                      </span>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
};
