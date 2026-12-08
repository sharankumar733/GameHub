import React from 'react';
import { NEWS_ARTICLES } from '../../data/wrestlingData';
import { NewsArticle } from '../../types/wrestling';
import { Newspaper, Calendar, Clock, ChevronRight } from 'lucide-react';
import { sound } from '../../utils/sound';

interface NewsSectionProps {
  onReadArticle: (article: NewsArticle) => void;
}

export const NewsSection: React.FC<NewsSectionProps> = ({ onReadArticle }) => {
  return (
    <section className="relative py-12 sm:py-20 px-4 sm:px-6 max-w-7xl mx-auto">
      {/* Section Header */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-12">
        <div>
          <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-emerald-400 mb-1">
            <Newspaper className="w-4 h-4 text-emerald-400" />
            <span>DISPATCH & WIRE BROADCASTS</span>
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-black text-white uppercase tracking-tight">
            COMMUNITY <span className="text-emerald-400">NEWS & INTEL</span>
          </h2>
        </div>
        <p className="text-xs sm:text-sm text-zinc-400 max-w-md">
          Official announcements, locker room scoops, balance patches, and combat calendar updates straight from the promotion board.
        </p>
      </div>

      {/* Grid of Glass News Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {NEWS_ARTICLES.map((article) => (
          <div
            key={article.id}
            className="glass-panel glass-panel-hover rounded-3xl overflow-hidden border border-emerald-500/25 flex flex-col justify-between group transition-all duration-300 shadow-xl"
          >
            {/* News Artwork Image */}
            <div className="relative h-44 w-full overflow-hidden">
              <img
                src={article.image}
                alt={article.title}
                className="w-full h-full object-cover filter brightness-80 group-hover:scale-105 group-hover:brightness-95 transition-all duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#030604] via-transparent to-transparent" />
              
              {/* Category Tag */}
              <div className="absolute top-3 left-3">
                <span className="px-2.5 py-1 rounded-lg text-[9px] font-black uppercase tracking-wider bg-black/80 text-emerald-400 border border-emerald-500/40 backdrop-blur-md">
                  {article.tag}
                </span>
              </div>
            </div>

            {/* Content Body */}
            <div className="p-5 flex-1 flex flex-col justify-between">
              <div>
                {/* Meta details */}
                <div className="flex items-center gap-2 text-[10px] text-zinc-400 mb-2">
                  <span className="flex items-center gap-1">
                    <Calendar className="w-3 h-3 text-emerald-400" />
                    {article.date}
                  </span>
                  <span>•</span>
                  <span className="flex items-center gap-1">
                    <Clock className="w-3 h-3 text-emerald-400" />
                    {article.readTime}
                  </span>
                </div>

                <h3 className="text-sm sm:text-base font-black text-white uppercase tracking-tight line-clamp-2 mb-2 group-hover:text-emerald-300 transition-colors leading-snug">
                  {article.title}
                </h3>

                <p className="text-xs text-zinc-300 line-clamp-3 leading-relaxed mb-4">
                  {article.summary}
                </p>
              </div>

              {/* READ MORE Button */}
              <button
                onClick={() => {
                  sound.playNeonClick();
                  onReadArticle(article);
                }}
                className="w-full py-2.5 rounded-xl bg-emerald-950/50 hover:bg-emerald-900/60 border border-emerald-500/30 text-emerald-300 font-bold text-xs uppercase tracking-wider flex items-center justify-center gap-1.5 transition-all focus:outline-none"
              >
                <span>READ MORE</span>
                <ChevronRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};
