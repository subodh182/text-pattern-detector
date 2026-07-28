import React, { useMemo } from 'react';
import { motion } from 'framer-motion';
import { Sparkles, Type, Layers, Zap, ShieldCheck, HeartPulse, ShieldAlert, Cpu } from 'lucide-react';
import { type AnalysisResults } from '../services/api';
import { classifyDocument } from './DocumentTypeDetector';

interface Props {
  text: string;
  results: AnalysisResults | null;
  fileName?: string;
  executionTimeMs?: number;
}

export const SmartAnalytics: React.FC<Props> = ({ text, results, fileName, executionTimeMs = 8 }) => {
  const classification = useMemo(() => classifyDocument(text, results, fileName), [text, results, fileName]);

  const totalPatternsFound = useMemo(() => {
    if (!results) return 0;
    const keysToSkip = ['statistics', 'type', 'category', 'riskLevel', 'riskScore'];
    let count = 0;
    for (const key of Object.keys(results)) {
      if (!keysToSkip.includes(key) && Array.isArray(results[key])) {
        count += results[key].length;
      }
    }
    return count;
  }, [results]);

  if (!results) return null;

  return (
    <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
      {/* Pattern Count */}
      <motion.div 
        whileHover={{ y: -4 }}
        className="glass-card p-5 rounded-2xl border border-indigo-500/20 bg-gradient-to-br from-indigo-500/10 to-transparent relative overflow-hidden group"
      >
        <div className="absolute top-0 right-0 p-3 opacity-20 group-hover:opacity-40 transition-opacity">
          <Sparkles className="w-12 h-12 text-indigo-500" />
        </div>
        <div className="text-xs font-bold uppercase tracking-wider text-indigo-600 dark:text-indigo-400 mb-1 flex items-center gap-1.5 relative z-10">
          <Sparkles className="w-3.5 h-3.5" /> Pattern Count
        </div>
        <div className="text-3xl font-black text-gray-900 dark:text-white relative z-10">{totalPatternsFound}</div>
        <div className="text-xs text-gray-500 mt-1 relative z-10 font-medium">Across 25+ regex categories</div>
      </motion.div>

      {/* Accuracy / Confidence */}
      <motion.div 
        whileHover={{ y: -4 }}
        className="glass-card p-5 rounded-2xl border border-cyan-500/20 bg-gradient-to-br from-cyan-500/10 to-transparent relative overflow-hidden group"
      >
        <div className="absolute top-0 right-0 p-3 opacity-20 group-hover:opacity-40 transition-opacity">
          <ShieldCheck className="w-12 h-12 text-cyan-500" />
        </div>
        <div className="text-xs font-bold uppercase tracking-wider text-cyan-600 dark:text-cyan-400 mb-1 flex items-center gap-1.5 relative z-10">
          <ShieldCheck className="w-3.5 h-3.5" /> Detection Accuracy
        </div>
        <div className="text-3xl font-black text-gray-900 dark:text-white relative z-10">{classification.confidence.toFixed(1)}%</div>
        <div className="text-xs text-gray-500 mt-1 relative z-10 font-medium">Classification confidence</div>
      </motion.div>

      {/* Health Score */}
      <motion.div 
        whileHover={{ y: -4 }}
        className="glass-card p-5 rounded-2xl border border-emerald-500/20 bg-gradient-to-br from-emerald-500/10 to-transparent relative overflow-hidden group"
      >
        <div className="absolute top-0 right-0 p-3 opacity-20 group-hover:opacity-40 transition-opacity">
          <HeartPulse className="w-12 h-12 text-emerald-500" />
        </div>
        <div className="text-xs font-bold uppercase tracking-wider text-emerald-600 dark:text-emerald-400 mb-1 flex items-center gap-1.5 relative z-10">
          <HeartPulse className="w-3.5 h-3.5" /> Health Score
        </div>
        <div className="text-3xl font-black text-gray-900 dark:text-white relative z-10">{classification.healthScore}/100</div>
        <div className="text-xs text-gray-500 mt-1 relative z-10 font-medium">Data safety index rating</div>
      </motion.div>

      {/* Execution Speed */}
      <motion.div 
        whileHover={{ y: -4 }}
        className="glass-card p-5 rounded-2xl border border-purple-500/20 bg-gradient-to-br from-purple-500/10 to-transparent relative overflow-hidden group"
      >
        <div className="absolute top-0 right-0 p-3 opacity-20 group-hover:opacity-40 transition-opacity">
          <Zap className="w-12 h-12 text-purple-500" />
        </div>
        <div className="text-xs font-bold uppercase tracking-wider text-purple-600 dark:text-purple-400 mb-1 flex items-center gap-1.5 relative z-10">
          <Zap className="w-3.5 h-3.5" /> Execution Speed
        </div>
        <div className="text-3xl font-black text-gray-900 dark:text-white relative z-10">{'<'}{executionTimeMs}ms</div>
        <div className="text-xs text-gray-500 mt-1 relative z-10 font-medium">Java 21 Engine Latency</div>
      </motion.div>

      {/* Words / Character Density */}
      <motion.div 
        whileHover={{ y: -4 }}
        className="glass-card p-5 rounded-2xl border border-blue-500/20 bg-gradient-to-br from-blue-500/5 to-transparent relative overflow-hidden"
      >
        <div className="text-[10px] font-bold uppercase tracking-wider text-blue-600 dark:text-blue-400 mb-1 flex items-center gap-1.5">
          <Type className="w-3 h-3" /> Character Density
        </div>
        <div className="text-xl font-black text-gray-900 dark:text-white">
          {new Intl.NumberFormat().format(results.statistics?.characters || text.length)}
        </div>
        <div className="text-[10px] text-gray-500 mt-0.5">{new Intl.NumberFormat().format(results.statistics?.words || 0)} total words</div>
      </motion.div>

      {/* Lines Count */}
      <motion.div 
        whileHover={{ y: -4 }}
        className="glass-card p-5 rounded-2xl border border-teal-500/20 bg-gradient-to-br from-teal-500/5 to-transparent relative overflow-hidden"
      >
        <div className="text-[10px] font-bold uppercase tracking-wider text-teal-600 dark:text-teal-400 mb-1 flex items-center gap-1.5">
          <Layers className="w-3 h-3" /> Line Breakdown
        </div>
        <div className="text-xl font-black text-gray-900 dark:text-white">
          {new Intl.NumberFormat().format(results.statistics?.lines || text.split('\n').length)}
        </div>
        <div className="text-[10px] text-gray-500 mt-0.5">Structured lines</div>
      </motion.div>
      
      {/* Risk Score */}
      <motion.div 
        whileHover={{ y: -4 }}
        className="glass-card p-5 rounded-2xl border border-rose-500/20 bg-gradient-to-br from-rose-500/5 to-transparent relative overflow-hidden"
      >
        <div className="text-[10px] font-bold uppercase tracking-wider text-rose-600 dark:text-rose-400 mb-1 flex items-center gap-1.5">
          <ShieldAlert className="w-3 h-3" /> Risk Score
        </div>
        <div className="text-xl font-black text-gray-900 dark:text-white">
          {classification.riskScore}/100
        </div>
        <div className="text-[10px] text-gray-500 mt-0.5">Threat vulnerability</div>
      </motion.div>

      {/* Compute Info */}
      <motion.div 
        whileHover={{ y: -4 }}
        className="glass-card p-5 rounded-2xl border border-amber-500/20 bg-gradient-to-br from-amber-500/5 to-transparent relative overflow-hidden"
      >
        <div className="text-[10px] font-bold uppercase tracking-wider text-amber-600 dark:text-amber-400 mb-1 flex items-center gap-1.5">
          <Cpu className="w-3 h-3" /> Processing Engine
        </div>
        <div className="text-xl font-black text-gray-900 dark:text-white">
          Stateless
        </div>
        <div className="text-[10px] text-gray-500 mt-0.5">0% DB Retention</div>
      </motion.div>
    </div>
  );
};
