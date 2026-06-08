import { notFound } from 'next/navigation';
import { GAME_REGISTRY } from '@/features/games/game-registry';
import { fetchSheetVocabulary } from '@/lib/google-sheets';

interface PageProps {
  params: Promise<{ gameId: string }>;
}

export const dynamic = 'force-dynamic';

export default async function GameInstancePage({ params }: PageProps) {
  const resolvedParams = await params;
  const gameConfig = GAME_REGISTRY[resolvedParams.gameId];

  if (!gameConfig) {
    notFound();
  }

  // 1. Fetch raw vocabulary data
  const rawWords = await fetchSheetVocabulary();
  
  // 2. Format vocabulary cleanly so all structures are safely mapped
  const formattedWords = (rawWords || []).map((item: any, index: number) => ({
    id: item.id || String(index),
    german: item.german || item.word || '',
    english: item.english || item.translation || '',
    category: item.category || 'General',
  }));

  const slicedWords = formattedWords.slice(0, 30);

  // 3. Bypass the strict registry assertion by declaring a loose component type
  // This tells TypeScript to let the component accept props cleanly without rigid interface matching
  const TargetGameComponent = gameConfig.component as React.ComponentType<any>;

  return (
    <main className="min-h-screen bg-slate-950 text-slate-100 py-12">
      <div className="max-w-4xl mx-auto px-4 text-center space-y-8">
        <div>
          <span className="px-3 py-1 rounded-full text-xs font-bold bg-indigo-500/10 text-indigo-400 border border-indigo-500/20">
            {gameConfig.difficulty} Module
          </span>
          <h1 className="text-4xl font-extrabold mt-2 tracking-tight">
            {gameConfig.title}
          </h1>
          <p className="text-slate-400 mt-2">{gameConfig.description}</p>
        </div>

        {/* Premium Translucent Card Canvas */}
        <div className="w-full rounded-2xl border border-slate-800/80 bg-slate-900/40 p-6 backdrop-blur-md">
          {/* Injected smoothly without dynamic type blocking */}
          <TargetGameComponent words={slicedWords} />
        </div>
      </div>
    </main>
  );
}