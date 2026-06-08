import React from 'react';
import { fetchSheetVocabulary } from '@/lib/google-sheets';

// Fallback Mock Components in case the files are missing or moving paths
const GenderPieChart = ({ data }: { data: any[] }) => {
  const genderData = data.reduce((acc: any, word: any) => {
    const gender = word.gender || word.Artikel || 'N/A';
    if (gender && gender !== 'N/A') acc[gender] = (acc[gender] || 0) + 1;
    return acc;
  }, {});

  return (
    <div className="p-6 bg-slate-900/50 rounded-2xl border border-slate-800 backdrop-blur-md text-left">
      <h3 className="text-lg font-semibold text-slate-200 mb-4">Nouns by Gender (der/die/das)</h3>
      <div className="space-y-2">
        {Object.entries(genderData).map(([gender, count]: [string, any]) => (
          <div key={gender} className="flex justify-between items-center bg-slate-950/40 p-3 rounded-lg border border-slate-800/40">
            <span className="capitalize text-slate-400 font-medium">{gender}</span>
            <span className="px-2.5 py-1 text-xs font-bold bg-indigo-500/10 text-indigo-400 border border-indigo-500/20 rounded-md">
              {count} words
            </span>
          </div>
        ))}
      </div>
    </div>
  );
};

const WordTypeBarChart = ({ data }: { data: any[] }) => {
  const typeData = data.reduce((acc: any, word: any) => {
    const type = word.wordType || word.Wortart || 'Other';
    acc[type] = (acc[type] || 0) + 1;
    return acc;
  }, {});

  return (
    <div className="p-6 bg-slate-900/50 rounded-2xl border border-slate-800 backdrop-blur-md text-left">
      <h3 className="text-lg font-semibold text-slate-200 mb-4">Vocabulary Distribution</h3>
      <div className="space-y-2">
        {Object.entries(typeData).map(([type, count]: [string, any]) => (
          <div key={type} className="flex justify-between items-center bg-slate-950/40 p-3 rounded-lg border border-slate-800/40">
            <span className="capitalize text-slate-400 font-medium">{type}</span>
            <span className="px-2.5 py-1 text-xs font-bold bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 rounded-md">
              {count} items
            </span>
          </div>
        ))}
      </div>
    </div>
  );
};

export const dynamic = 'force-dynamic';

export default async function DashboardPage() {
  // Fetch real-time data from your Google Sheet vocabulary engine
  const words = await fetchSheetVocabulary() || [];

  return (
    <main className="min-h-screen bg-slate-950 text-slate-100 py-12">
      <div className="max-w-5xl mx-auto px-4 space-y-8 text-center">
        <div>
          <span className="px-3 py-1 rounded-full text-xs font-bold bg-indigo-500/10 text-indigo-400 border border-indigo-500/20">
            Statistiken Hub
          </span>
          <h1 className="text-4xl font-extrabold mt-2 tracking-tight">Dein Lernfortschritt</h1>
          <p className="text-slate-400 mt-2">Real-time analytical breakdown of your German database</p>
        </div>

        {/* Overview Counter Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div className="p-6 bg-slate-900/30 border border-slate-800/60 rounded-xl">
            <p className="text-sm text-slate-400 font-medium">Total Saved Words</p>
            <p className="text-3xl font-black text-indigo-400 mt-1">{words.length}</p>
          </div>
          <div className="p-6 bg-slate-900/30 border border-slate-800/60 rounded-xl">
            <p className="text-sm text-slate-400 font-medium">Active Modules</p>
            <p className="text-3xl font-black text-emerald-400 mt-1">4</p>
          </div>
          <div className="p-6 bg-slate-900/30 border border-slate-800/60 rounded-xl">
            <p className="text-sm text-slate-400 font-medium">Sync Status</p>
            <p className="text-3xl font-black text-amber-400 mt-1">Live</p>
          </div>
        </div>

        {/* Analytics Charts Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <GenderPieChart data={words} />
          <WordTypeBarChart data={words} />
        </div>
      </div>
    </main>
  );
}