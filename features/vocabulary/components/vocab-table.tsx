'use client';

import React, { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { WordEntry } from '@/lib/google-sheets';

interface VocabTableProps {
  initialData: WordEntry[];
}

export const VocabTable: React.FC<VocabTableProps> = ({ initialData }) => {
  const [search, setSearch] = useState('');

  // Protect against string crashes via structural normalization
  const filteredData = useMemo(() => {
    const query = search.toLowerCase().trim();
    if (!query) return initialData;

    return initialData.filter((item) => {
      const word = (item.German || '').toLowerCase();
      const type = (item['Word Type'] || '').toLowerCase();
      const prefix = (item.Prefix || '').toLowerCase();
      const article = (item.Artikel || '').toLowerCase();

      return (
        word.includes(query) ||
        type.includes(query) ||
        prefix.includes(query) ||
        article.includes(query)
      );
    });
  }, [search, initialData]);

  // Premium color-coded visual indicator framework matching your design token layout
  const getGenderStyle = (article: string) => {
    const clean = (article || '').trim().toLowerCase();
    switch (clean) {
      case 'der': return 'border-l-4 border-blue-500/80 bg-blue-500/5 hover:bg-blue-500/10';
      case 'die': return 'border-l-4 border-pink-500/80 bg-pink-500/5 hover:bg-pink-500/10';
      case 'das': return 'border-l-4 border-green-500/80 bg-green-500/5 hover:bg-green-500/10';
      default: return 'border-l-4 border-slate-700/80 bg-slate-900/10 hover:bg-slate-900/20';
    }
  };

  return (
    <div className="w-full max-w-7xl mx-auto px-4 md:px-8 space-y-6">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 bg-slate-900/30 border border-slate-800/80 rounded-2xl p-4 backdrop-blur-md">
        <div>
          <h3 className="text-sm font-bold text-slate-300 uppercase tracking-wider">Matrix Query Filter</h3>
          <p className="text-xs text-slate-500">Live indexed matches returned: {filteredData.length}</p>
        </div>
        <input
          type="text"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Filter German, Word Type, Prefix..."
          className="w-full sm:w-80 px-4 py-2.5 rounded-xl bg-slate-950/80 border border-slate-800 text-slate-200 placeholder-slate-600 focus:outline-none focus:ring-2 focus:ring-indigo-500/40 transition-all text-sm backdrop-blur-sm shadow-inner"
        />
      </div>

      <div className="rounded-2xl border border-slate-800/80 bg-slate-950/40 backdrop-blur-md overflow-hidden shadow-2xl relative">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-slate-800 bg-slate-900/50 text-slate-400 text-xs font-bold uppercase tracking-widest select-none">
                <th className="py-4 px-6">German Vocabulary</th>
                <th className="py-4 px-6">Artikel Prefix</th>
                <th className="py-4 px-6">Word Type Class</th>
                <th className="py-4 px-6">Prefix Element</th>
                <th className="py-4 px-6 text-center">Difficulty Rating</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800/40 text-sm text-slate-300">
              <AnimatePresence mode="popLayout">
                {filteredData.length > 0 ? (
                  filteredData.map((item, idx) => (
                    <motion.tr
                      key={`${item.German}-${idx}`}
                      layout
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      transition={{ duration: 0.15 }}
                      className={`group transition-colors duration-150 ${getGenderStyle(item.Artikel)}`}
                    >
                      {/* German Word Column with a safe inline hover tooltip micro-interaction */}
                      <td className="py-4 px-6 font-semibold text-slate-100 relative group/cell z-20">
                        <span className="cursor-help border-b border-dotted border-slate-600 pb-0.5 hover:border-indigo-400 hover:text-indigo-300 transition-colors">
                          {item.German || '-'}
                        </span>
                        <div className="absolute left-6 top-10 scale-0 group-hover/cell:scale-100 bg-slate-950 border border-slate-700/80 text-xs text-indigo-300 px-3 py-2 rounded-xl transition-all duration-150 shadow-2xl z-50 max-w-xs pointer-events-none backdrop-blur-md whitespace-normal leading-relaxed">
                          <span className="text-[10px] text-slate-500 block font-mono mb-0.5 uppercase tracking-wider">English Meaning</span>
                          {item['English Meaning'] || '-'}
                        </div>
                      </td>
                      <td className="py-4 px-6 font-mono text-xs text-slate-400">
                        {item.Artikel ? item.Artikel.toUpperCase() : '-'}
                      </td>
                      <td className="py-4 px-6">
                        <span className="px-2.5 py-1 rounded-md text-xs font-medium bg-slate-900/60 text-slate-400 border border-slate-800">
                          {item['Word Type'] || '-'}
                        </span>
                      </td>
                      <td className="py-4 px-6 font-mono text-xs text-slate-400">
                        {item.Prefix || '-'}
                      </td>
                      <td className="py-4 px-6 text-center text-amber-500 font-medium font-mono text-xs tracking-wider select-none">
                        {item['Difficulty (1-5)'] ? '★'.repeat(Number(item['Difficulty (1-5)'])) : '-'}
                      </td>
                    </motion.tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan={5} className="py-12 px-6 text-center text-slate-500 italic font-medium">
                      No matching vocabulary entries found inside current workspace cache index.
                    </td>
                  </tr>
                )}
              </AnimatePresence>
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};