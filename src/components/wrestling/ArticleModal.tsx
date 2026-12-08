import React from 'react';
import { NewsArticle } from '../../types/wrestling';
import { X, Calendar, Clock, Newspaper, Shield, Share2 } from 'lucide-react';

interface ArticleModalProps {
  article: NewsArticle;
  onClose: () => void;
}

export const ArticleModal: React.FC<ArticleModalProps> = ({ article, onClose }) => {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-black/85 backdrop-blur-xl animate-in fade-in duration-200 overflow-y-auto">
      <div className="relative w-full max-w-3xl glass-panel rounded-3xl border border-emerald-500/40 p-5 sm:p-8 shadow-2xl shadow-emerald-950/80 my-auto">
        
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-5 right-5 p-2 rounded-xl bg-zinc-900 border border-emerald-500/30 text-zinc-300 hover:text-white transition-colors z-20"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Tag & Date */}
        <div className="flex items-center gap-3 mb-3">
          <span className="px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-wider bg-emerald-500 text-black">
            {article.tag}
          </span>
          <span className="text-xs text-zinc-400 flex items-center gap-1">
            <Calendar className="w-3.5 h-3.5 text-emerald-400" />
            {article.date}
          </span>
          <span className="text-xs text-zinc-400 flex items-center gap-1">
            <Clock className="w-3.5 h-3.5 text-emerald-400" />
            {article.readTime}
          </span>
        </div>

        {/* Headline */}
        <h2 className="text-xl sm:text-2xl md:text-3xl font-black text-white uppercase tracking-tight mb-4">
          {article.title}
        </h2>

        {/* Hero Image */}
        <div className="relative w-full h-56 sm:h-72 rounded-2xl overflow-hidden border border-emerald-500/30 mb-6">
          <img
            src={article.image}
            alt={article.title}
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />
        </div>

        {/* Article Paragraphs */}
        <div className="space-y-4 text-sm sm:text-base text-zinc-300 leading-relaxed mb-6">
          <p className="font-semibold text-emerald-300">
            {article.summary}
          </p>
          {article.content.map((p, idx) => (
            <p key={idx}>{p}</p>
          ))}
        </div>

        {/* Footer info */}
        <div className="pt-4 border-t border-emerald-500/20 flex items-center justify-between text-xs text-zinc-400">
          <span>APEX COMBAT WIRE • OFFICIAL PUBLICATION</span>
          <button 
            onClick={() => alert('Article link copied to clipboard!')}
            className="flex items-center gap-1.5 text-emerald-400 hover:underline"
          >
            <Share2 className="w-3.5 h-3.5" />
            Share Dispatch
          </button>
        </div>

      </div>
    </div>
  );
};
