'use client';

import React from 'react';
import Link from 'next/link';
import { motion, Variants } from 'framer-motion';

export default function Home() {
  const containerVariants: Variants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.15 }
    }
  };

  const itemVariants: Variants = {
    hidden: { opacity: 0, y: 30 },
    visible: { 
      opacity: 1, 
      y: 0, 
      transition: { type: "spring", stiffness: 100 } 
    }
  };

  return (
    <main className="min-h-screen bg-slate-950 text-slate-100 flex flex-col justify-center items-center relative overflow-hidden px-4 select-none">
      {/* Premium Multi-Toned Ambient Radial Glow Background Filters */}
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-indigo-500/10 blur-[120px] rounded-full pointer-events-none" />
      <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-emerald-500/5 blur-[150px] rounded-full pointer-events-none" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-blue-500/5 blur-[180px] rounded-full pointer-events-none" />

      {/* Structural Interactive Layout Core Wrapper */}
      <motion.div 
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="w-full max-w-4xl text-center space-y-12 z-10"
      >
        {/* Flag Indicator Badge Micro-interaction */}
        <motion.div 
          variants={itemVariants} 
          className="inline-flex items-center gap-2.5 px-4 py-2 rounded-full border border-slate-800/80 backdrop-blur-md bg-slate-900/30 text-xs font-semibold text-indigo-400 tracking-wider uppercase"
        >
          <span className="text-base animate-pulse">🇩🇪</span>
          Deutsch Lernen A2 Workspace
        </motion.div>

        {/* Dynamic Typography Engine Hero Text */}
        <motion.div variants={itemVariants} className="space-y-4">
          <h1 className="text-4xl md:text-6xl font-extrabold tracking-tight bg-clip-text text-transparent bg-gradient-to-b from-slate-50 via-slate-100 to-slate-400">
            Master German Vocabulary <br />
            <span className="bg-clip-text text-transparent bg-gradient-to-r from-indigo-400 via-blue-400 to-emerald-400">
              with Premium Analytics
            </span>
          </h1>
          <p className="text-md md:text-xl text-slate-400 max-w-2xl mx-auto font-medium leading-relaxed">
            An advanced feature-driven platform tracking noun genders, grammatical classes, and high-speed retrieval scoring engines built for accelerated memory absorption.
          </p>
        </motion.div>

        {/* Polymorphic Portal Interactive Navigation Grid */}
        <motion.div 
          variants={itemVariants} 
          className="grid grid-cols-1 sm:grid-cols-3 gap-6 max-w-3xl mx-auto w-full pt-4"
        >
          {/* Card Module 1: Vocabulary Matrix */}
          <Link href="/vocabulary" className="group block h-full">
            <motion.div 
              whileHover={{ y: -6, scale: 1.01 }}
              whileTap={{ scale: 0.99 }}
              className="h-full p-6 text-left rounded-2xl border border-slate-800/60 bg-slate-900/20 backdrop-blur-md transition-all duration-200 hover:border-indigo-500/40 relative overflow-hidden flex flex-col justify-between hover:shadow-[0_0_30px_-5px_rgba(99,102,241,0.15)]"
            >
              <div className="absolute inset-0 bg-gradient-to-br from-indigo-500/5 to-transparent pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              <div>
                <div className="w-12 h-12 rounded-xl bg-indigo-500/10 border border-indigo-500/20 flex items-center justify-center text-indigo-400 font-bold mb-4 group-hover:bg-indigo-500/20 group-hover:text-indigo-300 transition-colors">
                  📚
                </div>
                <h3 className="text-xl font-bold text-slate-100 group-hover:text-indigo-300 transition-colors">Wörterbuch Matrix</h3>
                <p className="text-sm text-slate-400 mt-2 leading-relaxed">
                  Browse the fully case-insulated dataset. Search terms instantly across grammatical boundaries with safe hover translation tooltips.
                </p>
              </div>
              <div className="mt-6 flex items-center gap-1.5 text-xs font-semibold text-indigo-400 group-hover:text-indigo-300">
                Launch Workspace <span>→</span>
              </div>
            </motion.div>
          </Link>

          {/* Card Module 2: Dashboard Statistics */}
          <Link href="/dashboard" className="group block h-full">
            <motion.div 
              whileHover={{ y: -6, scale: 1.01 }}
              whileTap={{ scale: 0.99 }}
              className="h-full p-6 text-left rounded-2xl border border-slate-800/60 bg-slate-900/20 backdrop-blur-md transition-all duration-200 hover:border-emerald-500/40 relative overflow-hidden flex flex-col justify-between hover:shadow-[0_0_30px_-5px_rgba(16,185,129,0.12)]"
            >
              <div className="absolute inset-0 bg-gradient-to-br from-emerald-500/5 to-transparent pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              <div>
                <div className="w-12 h-12 rounded-xl bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center text-emerald-400 font-bold mb-4 group-hover:bg-emerald-500/20 group-hover:text-emerald-300 transition-colors">
                  📊
                </div>
                <h3 className="text-xl font-bold text-slate-100 group-hover:text-emerald-300 transition-colors">Statistiken Hub</h3>
                <p className="text-sm text-slate-400 mt-2 leading-relaxed">
                  Analyze noun gender distributions and part of speech ratios through dynamic color-calibrated chart engines.
                </p>
              </div>
              <div className="mt-6 flex items-center gap-1.5 text-xs font-semibold text-emerald-400 group-hover:text-emerald-300">
                Open Analytics <span>→</span>
              </div>
            </motion.div>
          </Link>

          {/* Card Module 3: Dynamic Games Hub */}
          <Link href="/games" className="group block h-full">
            <motion.div 
              whileHover={{ y: -6, scale: 1.01 }}
              whileTap={{ scale: 0.99 }}
              className="h-full p-6 text-left rounded-2xl border border-slate-800/80 bg-slate-900/20 backdrop-blur-md transition-all duration-200 hover:border-violet-500/40 relative overflow-hidden flex flex-col justify-between hover:shadow-[0_0_30px_-5px_rgba(139,92,246,0.12)]"
            >
              <div className="absolute inset-0 bg-gradient-to-br from-violet-500/5 to-transparent pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              <div>
                <div className="w-12 h-12 rounded-xl bg-violet-500/10 border border-violet-500/20 flex items-center justify-center text-violet-400 font-bold mb-4 group-hover:bg-violet-500/20 group-hover:text-violet-300 transition-colors">
                  🕹️
                </div>
                <h3 className="text-xl font-bold text-slate-100 group-hover:text-violet-300 transition-colors">Spiele Hub</h3>
                <p className="text-sm text-slate-400 mt-2 leading-relaxed">
                  Engage in dynamic learning systems like the Artikel Matcher or high-speed tactile Memory grids.
                </p>
              </div>
              <div className="mt-6 flex items-center gap-1.5 text-xs font-semibold text-violet-400 group-hover:text-violet-300">
                Play Modules <span>→</span>
              </div>
            </motion.div>
          </Link>
        </motion.div>

        {/* Global Scalability Subtext */}
        <motion.p 
          variants={itemVariants}
          className="text-xs text-slate-600 font-mono tracking-wider pt-6"
        >
          CONNECTED TO SUPABASE POSTGRESQL LAYER // NEXT.JS SECURE ROUTING
        </motion.p>
      </motion.div>
    </main>
  );
}