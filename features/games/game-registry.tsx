import React from 'react';
import { Database } from '@/types/database.types';

type Vocabulary = Database['public']['Tables']['vocabulary']['Row'];

export interface GameComponentProps {
  words: Vocabulary[];
  onGameComplete: (score: number, metadata: Record<string, any>) => void;
}

export interface GameDefinition {
  id: string;
  title: string;
  description: string;
  difficulty: 'A1' | 'A2' | 'B1';
  component: React.ComponentType<GameComponentProps>;
}

// Decoupled dynamic placeholder modules
const ArticleMatchShell: React.FC<GameComponentProps> = () => (
  <div className="py-12 text-center text-slate-400">Artikel Matcher Game Engine Engine Initialized...</div>
);

const MemoryGameShell: React.FC<GameComponentProps> = () => (
  <div className="py-12 text-center text-slate-400">Memory Matrix Matching Canvas Active...</div>
);

export const GAME_REGISTRY: Record<string, GameDefinition> = {
  'article-match': {
    id: 'article-match',
    title: 'Artikel Matcher',
    description: 'Fast-paced decision cycles targeting noun gender prefixes.',
    difficulty: 'A1',
    component: ArticleMatchShell,
  },
  'vokabel-memory': {
    id: 'vokabel-memory',
    title: 'Vokabel Memory',
    description: 'Classic layout pairing matching semantic translation structures.',
    difficulty: 'A2',
    component: MemoryGameShell,
  },
};