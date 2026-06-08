import React from 'react';
import { fetchSheetVocabulary } from '@/lib/google-sheets';
import { VocabTable } from '@/features/vocabulary/components/vocab-table';

// Enforce modern server side compilation mapping 
export const dynamic = 'force-dynamic';

export default async function VocabularyPage() {
  // Safe server-side extraction pipeline 
  const data = await fetchSheetVocabulary();

  return (
    <main className="min-h-screen bg-slate-950 text-slate-100 py-12 relative overflow-hidden selection:bg-indigo-500/30">
      {/* Premium Ambient Background Glow Filters */}
      <div className="absolute top-0 right-1/4 w-[500px] h-[500px] bg-indigo-500/5 blur-[150px] rounded-full pointer-events-none" />
      <div className="absolute bottom-0 left-1/4 w-[600px] h-[600px] bg-blue-500/5 blur-[180px] rounded-full pointer-events-none" />

      <div className="relative z-10 space-y-10">
        <div className="max-w-7xl mx-auto px-4 md:px-8 text-left">
          <span className="px-3 py-1 rounded-full text-xs font-bold bg-indigo-500/10 text-indigo-400 border border-indigo-500/20 uppercase tracking-widest">
            Data Stream: Active
          </span>
          <h1 className="text-4xl font-extrabold mt-3 tracking-tight bg-clip-text text-transparent bg-gradient-to-b from-slate-50 to-slate-400">
            Wörterbuch Matrix
          </h1>
          <p className="text-slate-400 mt-2 max-w-xl text-sm md:text-base">
            Live interactive control panel synced to cloud spreadsheet layers. Search vocabulary fields instantly across structural boundaries.
          </p>
        </div>

        {/* Client-Side Translucent Table Wrapper Workspace Grid */}
        <VocabTable initialData={data} />
      </div>
    </main>
  );
}