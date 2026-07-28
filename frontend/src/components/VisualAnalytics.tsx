import React, { useMemo } from 'react';
import { motion } from 'framer-motion';
import { BarChart3, Activity } from 'lucide-react';
import { type AnalysisResults } from '../services/api';
import { classifyDocument } from './DocumentTypeDetector';

interface Props {
  text: string;
  results: AnalysisResults | null;
  fileName?: string;
}

export const VisualAnalytics: React.FC<Props> = ({ text, results, fileName }) => {
  const classification = useMemo(() => classifyDocument(text, results, fileName), [text, results, fileName]);

  const categoryData = useMemo(() => {
    if (!results) return [];
    
    let pii = 0;
    let financial = 0;
    let network = 0;
    let dev = 0;

    // Contact & PII
    pii += (results.emails?.length || 0) + (results.phones?.length || 0) + (results.dates?.length || 0) + 
           (results.aadhaarNumbers?.length || 0) + (results.passports?.length || 0) + (results.passportNumbers?.length || 0) + 
           (results.pinCodes?.length || 0);
    
    // Financial & Legal
    financial += (results.creditCards?.length || 0) + (results.panNumbers?.length || 0) + 
                 (results.gstNumbers?.length || 0) + (results.vehicleNumbers?.length || 0) + (results.upiIds?.length || 0);
    
    // Network & Web
    network += (results.urls?.length || 0) + (results.ipAddresses?.length || 0) + 
               (results.ipv6Addresses?.length || 0) + (results.macAddresses?.length || 0) + (results.hashtags?.length || 0);
    
    // Developer & Code
    dev += (results.programmingKeywords?.length || 0) + (results.hexColors?.length || 0) + 
           (results.filePaths?.length || 0) + (results.htmlTags?.length || 0) + 
           (results.mdLinks?.length || 0) + (results.markdownLinks?.length || 0);

    const total = pii + financial + network + dev;
    if (total === 0) return [];

    return [
      { name: 'Contact & PII', count: pii, percent: Math.round((pii / total) * 100), color: 'bg-emerald-500' },
      { name: 'Financial & Legal', count: financial, percent: Math.round((financial / total) * 100), color: 'bg-amber-500' },
      { name: 'Network & Web', count: network, percent: Math.round((network / total) * 100), color: 'bg-cyan-500' },
      { name: 'Developer & Code', count: dev, percent: Math.round((dev / total) * 100), color: 'bg-purple-500' },
    ].filter(item => item.count > 0).sort((a, b) => b.count - a.count);
  }, [results]);

  if (!results || categoryData.length === 0) return null;

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
      {/* Category Distribution Chart */}
      <motion.div 
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        className="glass-card rounded-2xl p-6 border border-gray-200/80 dark:border-gray-800/80 shadow-lg"
      >
        <div className="flex items-center gap-2 mb-6">
          <BarChart3 className="w-5 h-5 text-indigo-500" />
          <h3 className="text-sm font-bold text-gray-900 dark:text-white uppercase tracking-wider">
            Pattern Distribution
          </h3>
        </div>

        <div className="space-y-4">
          {categoryData.map((item, idx) => (
            <div key={idx}>
              <div className="flex justify-between text-xs font-bold mb-1">
                <span className="text-gray-700 dark:text-gray-300">{item.name}</span>
                <span className="text-gray-500">{item.count} items ({item.percent}%)</span>
              </div>
              <div className="w-full h-2.5 bg-gray-100 dark:bg-gray-800 rounded-full overflow-hidden">
                <motion.div 
                  initial={{ width: 0 }}
                  animate={{ width: `${item.percent}%` }}
                  transition={{ duration: 1, ease: "easeOut", delay: idx * 0.1 }}
                  className={`h-full rounded-full ${item.color} shadow-[0_0_10px_rgba(0,0,0,0.2)]`}
                />
              </div>
            </div>
          ))}
        </div>
      </motion.div>

      {/* Risk & Health Meter */}
      <motion.div 
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        className="glass-card rounded-2xl p-6 border border-gray-200/80 dark:border-gray-800/80 shadow-lg relative overflow-hidden"
      >
        <div className="flex items-center gap-2 mb-6 relative z-10">
          <Activity className="w-5 h-5 text-rose-500" />
          <h3 className="text-sm font-bold text-gray-900 dark:text-white uppercase tracking-wider">
            Risk & Health Radar
          </h3>
        </div>

        <div className="flex items-center justify-around h-full pb-6 relative z-10">
          {/* Circular Risk Meter (Custom SVG) */}
          <div className="relative flex flex-col items-center justify-center">
            <svg width="120" height="120" viewBox="0 0 120 120" className="transform -rotate-90">
              <circle cx="60" cy="60" r="50" fill="none" stroke="currentColor" strokeWidth="12" className="text-gray-100 dark:text-gray-800" />
              <motion.circle 
                cx="60" 
                cy="60" 
                r="50" 
                fill="none" 
                stroke={classification.riskScore > 75 ? '#EF4444' : classification.riskScore > 40 ? '#F59E0B' : '#10B981'} 
                strokeWidth="12" 
                strokeDasharray="314"
                strokeDashoffset="314"
                strokeLinecap="round"
                animate={{ strokeDashoffset: 314 - (314 * classification.riskScore) / 100 }}
                transition={{ duration: 1.5, ease: "easeOut" }}
              />
            </svg>
            <div className="absolute inset-0 flex flex-col items-center justify-center">
              <span className="text-2xl font-black text-gray-900 dark:text-white">{classification.riskScore}</span>
              <span className="text-[9px] uppercase font-bold text-gray-500 tracking-widest">Risk</span>
            </div>
          </div>

          <div className="space-y-4">
            <div>
              <div className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">Threat Level</div>
              <div className={`text-lg font-black ${
                classification.riskLevel === 'Low' ? 'text-emerald-500' :
                classification.riskLevel === 'Medium' ? 'text-amber-500' :
                classification.riskLevel === 'High' ? 'text-rose-500' : 'text-rose-600 animate-pulse'
              }`}>
                {classification.riskLevel}
              </div>
            </div>
            
            <div>
              <div className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">Document Health</div>
              <div className="text-lg font-black text-emerald-500">
                {classification.healthScore}/100
              </div>
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  );
};
