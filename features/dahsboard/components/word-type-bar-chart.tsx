'use html';
'use client';

import React from 'react';
import { ResponsiveContainer, BarChart, Bar, XAxis, YAxis, Cell, Tooltip, CartesianGrid } from 'recharts';
import { motion } from 'framer-motion';
import { Database } from '@/types/database.types';

type Vocabulary = Database['public']['Tables']['vocabulary']['Row'];

interface WordTypeBarChartProps {
  data: Vocabulary[];
}

const TYPE_COLORS: Record<string, string> = {
  noun: '#6366F1',      // Indigo Accent
  verb: '#F59E0B',      // Amber Accent
  adjective: '#06B6D4', // Cyan Accent
  other: '#64748B',     // Slate Neutral
};

export const WordTypeBarChart: React.FC<WordTypeBarChartProps> = ({ data }) => {
  const processedData = React.useMemo(() => {
    const counts: Record<string, number> = { noun: 0, verb: 0, adjective: 0, other: 0 };

    data.forEach((item) => {
      const type = item.word_type?.trim().toLowerCase();
      if (type && ['noun', 'verb', 'adjective'].includes(type)) {
        counts[type]++;
      } else {
        counts['other']++;
      }
    });

    return Object.entries(counts).map(([key, value]) => ({
      name: key.charAt(0).toUpperCase() + key.slice(1),
      count: value,
      fill: TYPE_COLORS[key],
    }));
  }, [data]);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: 0.1 }}
      className="p-6 rounded-2xl border border-slate-800/80 backdrop-blur-md bg-slate-900/40 h-[400px] flex flex-col justify-between"
    >
      <div>
        <h3 className="text-xl font-bold text-slate-100 tracking-tight">Wortarten-Verteilung</h3>
        <p className="text-sm text-slate-400">Total metrics tracking across vocabulary word types</p>
      </div>

      <div className="w-full h-[280px]">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={processedData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" vertical={false} />
            <XAxis dataKey="name" stroke="#64748b" tickLine={false} />
            <YAxis stroke="#64748b" tickLine={false} />
            <Tooltip
              cursor={{ fill: 'rgba(255,255,255,0.03)' }}
              contentStyle={{
                backgroundColor: '#0f172a',
                borderColor: '#334155',
                borderRadius: '12px',
                color: '#f8fafc',
              }}
            />
            <Bar dataKey="count" radius={[6, 6, 0, 0]}>
              {processedData.map((entry, index) => (
                <Cell key={`cell-${index}`} fill={entry.fill} />
              ))}
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      </div>
    </motion.div>
  );
};