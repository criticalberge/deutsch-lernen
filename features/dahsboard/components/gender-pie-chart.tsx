'use html';
'use client';

import React from 'react';
import { ResponsiveContainer, PieChart, Pie, Cell, Tooltip, Legend } from 'recharts';
import { motion } from 'framer-motion';
import { Database } from '@/types/database.types';

type Vocabulary = Database['public']['Tables']['vocabulary']['Row'];

interface GenderPieChartProps {
  data: Vocabulary[];
}

const GENDER_COLORS: Record<string, string> = {
  der: '#3B82F6',   // Neon Blue
  die: '#EC4899',   // Vibrant Pink
  das: '#10B981',   // Emerald Green
  mischung: '#8B5CF6' // Premium Purple for mixed/other types
};

export const GenderPieChart: React.FC<GenderPieChartProps> = ({ data }) => {
  const processedData = React.useMemo(() => {
    const counts: Record<string, number> = { der: 0, die: 0, das: 0, mischung: 0 };
    
    data.forEach((item) => {
      const art = item.article?.trim().toLowerCase();
      if (art && ['der', 'die', 'das'].includes(art)) {
        counts[art]++;
      } else {
        counts['mischung']++;
      }
    });

    return Object.entries(counts)
      .map(([key, value]) => ({
        name: key === 'mischung' ? 'Mischung / Other' : key.toUpperCase(),
        value,
        color: GENDER_COLORS[key],
      }))
      .filter((item) => item.value > 0);
  }, [data]);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="p-6 rounded-2xl border border-slate-800/80 backdrop-blur-md bg-slate-900/40 h-[400px] flex flex-col justify-between"
    >
      <div>
        <h3 className="text-xl font-bold text-slate-100 tracking-tight">Artikel-Verteilung</h3>
        <p className="text-sm text-slate-400">Proportional breakdown of German noun genders</p>
      </div>

      <div className="w-full h-[280px]">
        <ResponsiveContainer width="100%" height="100%">
          <PieChart>
            <Pie
              data={processedData}
              cx="50%"
              cy="50%"
              innerRadius={70}
              outerRadius={90}
              paddingAngle={4}
              dataKey="value"
            >
              {processedData.map((entry, index) => (
                <Cell key={`cell-${index}`} fill={entry.color} stroke="#020617" strokeWidth={2} />
              ))}
            </Pie>
            <Tooltip
              contentStyle={{
                backgroundColor: '#0f172a',
                borderColor: '#334155',
                borderRadius: '12px',
                color: '#f8fafc',
              }}
            />
            <Legend formatter={(value) => <span className="text-slate-300 font-medium text-sm">{value}</span>} />
          </PieChart>
        </ResponsiveContainer>
      </div>
    </motion.div>
  );
};