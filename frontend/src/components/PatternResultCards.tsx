import React, { useMemo, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  ShieldCheck, Activity, Lock, Key, Calendar, Clock, MapPin, 
  CreditCard, Layers, Car, Globe, Cpu, Terminal, Hash, 
  Code, Sparkles, Folder, Link as LinkIcon, Search, AlertCircle, 
  Copy, Check, ChevronDown, ChevronUp, FileJson, FileText,
  Printer
} from 'lucide-react';
import { type AnalysisResults } from '../services/api';
import toast from 'react-hot-toast';

interface DetectorConfig {
  id: string;
  title: string;
  key: keyof AnalysisResults;
  category: 'pii' | 'financial' | 'network' | 'dev' | 'security';
  icon: React.ReactNode;
  colorClass: string;
  bgClass: string;
  badgeClass: string;
}

const DETECTORS: DetectorConfig[] = [
  { id: 'emails', title: 'Email Addresses', key: 'emails', category: 'pii', icon: <ShieldCheck className="w-4 h-4" />, colorClass: 'text-blue-500', bgClass: 'bg-blue-500/10', badgeClass: 'border-blue-500/20 text-blue-600 dark:text-blue-400' },
  { id: 'phones', title: 'Phone Numbers', key: 'phones', category: 'pii', icon: <Activity className="w-4 h-4" />, colorClass: 'text-emerald-500', bgClass: 'bg-emerald-500/10', badgeClass: 'border-emerald-500/20 text-emerald-600 dark:text-emerald-400' },
  { id: 'aadhaar', title: 'Aadhaar Identifiers', key: 'aadhaarNumbers', category: 'pii', icon: <Lock className="w-4 h-4" />, colorClass: 'text-indigo-500', bgClass: 'bg-indigo-500/10', badgeClass: 'border-indigo-500/20 text-indigo-600 dark:text-indigo-400' },
  { id: 'passports', title: 'Passport Credentials', key: 'passports', category: 'pii', icon: <Key className="w-4 h-4" />, colorClass: 'text-emerald-600', bgClass: 'bg-emerald-600/10', badgeClass: 'border-emerald-600/20 text-emerald-700 dark:text-emerald-400' },
  { id: 'dates', title: 'Chronological Dates', key: 'dates', category: 'pii', icon: <Calendar className="w-4 h-4" />, colorClass: 'text-yellow-500', bgClass: 'bg-yellow-500/10', badgeClass: 'border-yellow-500/20 text-yellow-600 dark:text-yellow-400' },
  { id: 'times', title: 'Timestamps', key: 'times', category: 'pii', icon: <Clock className="w-4 h-4" />, colorClass: 'text-cyan-500', bgClass: 'bg-cyan-500/10', badgeClass: 'border-cyan-500/20 text-cyan-600 dark:text-cyan-400' },
  { id: 'pincodes', title: 'Postal PIN Codes', key: 'pinCodes', category: 'pii', icon: <MapPin className="w-4 h-4" />, colorClass: 'text-rose-400', bgClass: 'bg-rose-400/10', badgeClass: 'border-rose-400/20 text-rose-500 dark:text-rose-400' },
  
  { id: 'creditcards', title: 'Credit / Debit Cards', key: 'creditCards', category: 'financial', icon: <CreditCard className="w-4 h-4" />, colorClass: 'text-rose-500', bgClass: 'bg-rose-500/10', badgeClass: 'border-rose-500/20 text-rose-600 dark:text-rose-400' },
  { id: 'pan', title: 'PAN Tax Identities', key: 'panNumbers', category: 'financial', icon: <ShieldCheck className="w-4 h-4" />, colorClass: 'text-purple-500', bgClass: 'bg-purple-500/10', badgeClass: 'border-purple-500/20 text-purple-600 dark:text-purple-400' },
  { id: 'gst', title: 'GSTIN Tax IDs', key: 'gstNumbers', category: 'financial', icon: <Layers className="w-4 h-4" />, colorClass: 'text-orange-500', bgClass: 'bg-orange-500/10', badgeClass: 'border-orange-500/20 text-orange-600 dark:text-orange-400' },
  { id: 'upi', title: 'UPI Handles', key: 'upiIds', category: 'financial', icon: <Activity className="w-4 h-4" />, colorClass: 'text-pink-500', bgClass: 'bg-pink-500/10', badgeClass: 'border-pink-500/20 text-pink-600 dark:text-pink-400' },
  { id: 'vehicles', title: 'Vehicle Licenses', key: 'vehicleNumbers', category: 'financial', icon: <Car className="w-4 h-4" />, colorClass: 'text-violet-500', bgClass: 'bg-violet-500/10', badgeClass: 'border-violet-500/20 text-violet-600 dark:text-violet-400' },

  { id: 'urls', title: 'Web URLs & Links', key: 'urls', category: 'network', icon: <Globe className="w-4 h-4" />, colorClass: 'text-cyan-500', bgClass: 'bg-cyan-500/10', badgeClass: 'border-cyan-500/20 text-cyan-600 dark:text-cyan-400' },
  { id: 'ips', title: 'IPv4 Network Octets', key: 'ipAddresses', category: 'network', icon: <Cpu className="w-4 h-4" />, colorClass: 'text-sky-500', bgClass: 'bg-sky-500/10', badgeClass: 'border-sky-500/20 text-sky-600 dark:text-sky-400' },
  { id: 'ipv6', title: 'IPv6 Network Octets', key: 'ipv6Addresses', category: 'network', icon: <Cpu className="w-4 h-4" />, colorClass: 'text-sky-600', bgClass: 'bg-sky-600/10', badgeClass: 'border-sky-600/20 text-sky-700 dark:text-sky-400' },
  { id: 'macs', title: 'MAC Hardwares', key: 'macAddresses', category: 'network', icon: <Terminal className="w-4 h-4" />, colorClass: 'text-fuchsia-500', bgClass: 'bg-fuchsia-500/10', badgeClass: 'border-fuchsia-500/20 text-fuchsia-600 dark:text-fuchsia-400' },
  { id: 'hashtags', title: 'Social Hashtags (#)', key: 'hashtags', category: 'network', icon: <Hash className="w-4 h-4" />, colorClass: 'text-pink-400', bgClass: 'bg-pink-400/10', badgeClass: 'border-pink-400/20 text-pink-500 dark:text-pink-400' },

  { id: 'keywords', title: 'Language Keywords', key: 'programmingKeywords', category: 'dev', icon: <Code className="w-4 h-4" />, colorClass: 'text-gray-500', bgClass: 'bg-gray-500/10', badgeClass: 'border-gray-500/20 text-gray-600 dark:text-gray-400' },
  { id: 'hexcolors', title: 'Hex Design Colors', key: 'hexColors', category: 'dev', icon: <Sparkles className="w-4 h-4" />, colorClass: 'text-amber-500', bgClass: 'bg-amber-500/10', badgeClass: 'border-amber-500/20 text-amber-600 dark:text-amber-400' },
  { id: 'filepaths', title: 'System File Paths', key: 'filePaths', category: 'dev', icon: <Folder className="w-4 h-4" />, colorClass: 'text-teal-500', bgClass: 'bg-teal-500/10', badgeClass: 'border-teal-500/20 text-teal-600 dark:text-teal-400' },
  { id: 'markdown', title: 'Markdown Links', key: 'mdLinks', category: 'dev', icon: <LinkIcon className="w-4 h-4" />, colorClass: 'text-indigo-400', bgClass: 'bg-indigo-400/10', badgeClass: 'border-indigo-400/20 text-indigo-500 dark:text-indigo-400' },
  { id: 'htmltags', title: 'HTML / XML Tags', key: 'htmlTags', category: 'dev', icon: <Code className="w-4 h-4" />, colorClass: 'text-rose-400', bgClass: 'bg-rose-400/10', badgeClass: 'border-rose-400/20 text-rose-500 dark:text-rose-400' },

  { id: 'apikeys', title: 'API Keys & Secrets', key: 'apiKeys', category: 'security', icon: <Key className="w-4 h-4" />, colorClass: 'text-rose-600', bgClass: 'bg-rose-600/10', badgeClass: 'border-rose-600/20 text-rose-700 dark:text-rose-400' },
  { id: 'jwttokens', title: 'JWT Access Tokens', key: 'jwtTokens', category: 'security', icon: <Lock className="w-4 h-4" />, colorClass: 'text-purple-600', bgClass: 'bg-purple-600/10', badgeClass: 'border-purple-600/20 text-purple-700 dark:text-purple-400' },
  { id: 'dbconn', title: 'Database Strings', key: 'dbConnections', category: 'security', icon: <Terminal className="w-4 h-4" />, colorClass: 'text-amber-600', bgClass: 'bg-amber-600/10', badgeClass: 'border-amber-600/20 text-amber-700 dark:text-amber-400' },
  { id: 'sqli', title: 'SQL Injection Payloads', key: 'sqlInjections', category: 'security', icon: <AlertCircle className="w-4 h-4" />, colorClass: 'text-rose-600', bgClass: 'bg-rose-600/10', badgeClass: 'border-rose-600/20 text-rose-700 dark:text-rose-400 font-black animate-pulse' },
  { id: 'xss', title: 'XSS Script Payloads', key: 'xssPayloads', category: 'security', icon: <AlertCircle className="w-4 h-4" />, colorClass: 'text-rose-600', bgClass: 'bg-rose-600/10', badgeClass: 'border-rose-600/20 text-rose-700 dark:text-rose-400 font-black animate-pulse' },
];

interface Props {
  results: AnalysisResults | null;
}

export const PatternResultCards: React.FC<Props> = ({ results }) => {
  const [activeTab, setActiveTab] = useState<'all' | 'pii' | 'financial' | 'network' | 'dev' | 'security'>('all');
  const [searchTerm, setSearchTerm] = useState('');
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [expandedCards, setExpandedCards] = useState<Record<string, boolean>>({});

  const toggleExpand = (id: string) => {
    setExpandedCards(prev => ({ ...prev, [id]: !prev[id] }));
  };

  const handleCopy = (content: string, id: string) => {
    navigator.clipboard.writeText(content);
    setCopiedId(id);
    toast.success('Copied to clipboard');
    setTimeout(() => setCopiedId(null), 2000);
  };

  const exportAsJSON = () => {
    if (!results) return;
    const blob = new Blob([JSON.stringify(results, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'Pattern-AI-Intelligence-Export.json';
    a.click();
    toast.success('Exported as JSON');
  };

  const exportAsCSV = () => {
    if (!results) return;
    let csv = 'Category,Pattern Type,Matched Value\n';
    filteredDetectors.forEach(det => {
      const items = (results[det.key] as string[]) || (det.key === 'passports' ? results.passportNumbers : []) || [];
      items.forEach(item => {
        csv += `"${det.category}","${det.title}","${item.replace(/"/g, '""')}"\n`;
      });
    });
    const blob = new Blob([csv], { type: 'text/csv' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'Pattern-AI-Intelligence-Export.csv';
    a.click();
    toast.success('Exported as CSV');
  };

  const filteredDetectors = useMemo(() => {
    if (!results) return [];
    return DETECTORS.filter((det) => {
      // Fallback for overlapping backend keys
      const arr = (results[det.key] as string[]) || (det.key === 'passports' ? results.passportNumbers : []) || (det.key === 'mdLinks' ? results.markdownLinks : []) || [];
      const hasItems = arr.length > 0;
      const matchesCategory = activeTab === 'all' || det.category === activeTab;
      const matchesSearch = searchTerm === '' || 
        det.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
        arr.some(item => item.toLowerCase().includes(searchTerm.toLowerCase()));
      return hasItems && matchesCategory && matchesSearch;
    }).sort((a, b) => {
      const arrA = (results[a.key] as string[]) || [];
      const arrB = (results[b.key] as string[]) || [];
      return arrB.length - arrA.length; // Sort by count desc
    });
  }, [results, activeTab, searchTerm]);

  if (!results) return null;

  return (
    <div className="space-y-6">
      {/* Action Bar */}
      <div className="flex flex-col xl:flex-row justify-between items-start xl:items-center gap-4 bg-white/60 dark:bg-[#111827]/60 p-3 rounded-2xl border border-gray-200/80 dark:border-gray-800/80 backdrop-blur-xl shadow-sm">
        
        {/* Category Tabs */}
        <div className="flex flex-wrap items-center gap-1 w-full xl:w-auto">
          {(['all', 'pii', 'financial', 'network', 'dev', 'security'] as const).map((tab) => {
            const labels = {
              all: 'All Intelligence',
              pii: 'Contact & PII',
              financial: 'Financial & Legal',
              network: 'Network & Web',
              dev: 'Developer & Code',
              security: 'Security & Threats'
            };
            return (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`px-4 py-2 rounded-xl text-xs font-bold transition-all ${
                  activeTab === tab
                    ? 'bg-indigo-600 text-white shadow-md shadow-indigo-500/25'
                    : 'text-gray-600 dark:text-gray-400 hover:bg-white dark:hover:bg-gray-800'
                }`}
              >
                {labels[tab]}
              </button>
            );
          })}
        </div>

        {/* Search & Export Actions */}
        <div className="flex flex-wrap items-center gap-2 w-full xl:w-auto">
          <div className="relative flex-1 xl:w-56">
            <Search className="w-4 h-4 text-gray-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder="Search values..."
              className="w-full pl-10 pr-4 py-2 rounded-xl bg-gray-50 dark:bg-[#09090B] border border-gray-200 dark:border-gray-800 text-xs text-gray-900 dark:text-white focus:outline-none focus:border-indigo-500"
            />
          </div>
          
          <div className="flex items-center gap-1 bg-gray-100 dark:bg-gray-800 rounded-xl p-1">
            <button onClick={exportAsJSON} className="p-2 rounded-lg hover:bg-white dark:hover:bg-gray-700 text-gray-600 dark:text-gray-300 transition-colors" title="Export JSON">
              <FileJson className="w-4 h-4" />
            </button>
            <button onClick={exportAsCSV} className="p-2 rounded-lg hover:bg-white dark:hover:bg-gray-700 text-gray-600 dark:text-gray-300 transition-colors" title="Export CSV">
              <FileText className="w-4 h-4" />
            </button>
            <button onClick={() => window.print()} className="p-2 rounded-lg hover:bg-white dark:hover:bg-gray-700 text-gray-600 dark:text-gray-300 transition-colors" title="Print Report">
              <Printer className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>

      {/* Grid of Results */}
      {filteredDetectors.length === 0 ? (
        <motion.div 
          initial={{ opacity: 0 }} animate={{ opacity: 1 }}
          className="glass-card p-16 rounded-3xl text-center space-y-4 border-dashed"
        >
          <AlertCircle className="w-12 h-12 text-gray-400 mx-auto" />
          <h3 className="font-black text-xl text-gray-900 dark:text-white">Zero Results Found</h3>
          <p className="text-sm text-gray-500 max-w-md mx-auto">
            Our neural engine could not identify any patterns matching your current filter criteria or search query.
          </p>
        </motion.div>
      ) : (
        <motion.div layout className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          <AnimatePresence>
            {filteredDetectors.map((det) => {
              const items = (results[det.key] as string[]) || (det.key === 'passports' ? results.passportNumbers : []) || (det.key === 'mdLinks' ? results.markdownLinks : []) || [];
              const allCopied = copiedId === `all-${det.id}`;
              const isExpanded = expandedCards[det.id];
              const displayItems = isExpanded ? items : items.slice(0, 3);
              const hasMore = items.length > 3;

              return (
                <motion.div
                  key={det.id}
                  layout
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  whileHover={{ y: -4 }}
                  className="glass-card rounded-2xl border border-gray-200/80 dark:border-gray-800/80 p-5 flex flex-col justify-between shadow-sm hover:shadow-xl transition-all group"
                >
                  <div>
                    {/* Card Header */}
                    <div className="flex justify-between items-start mb-5">
                      <div className="flex items-center gap-3">
                        <div className={`p-2.5 rounded-xl ${det.bgClass} ${det.colorClass}`}>
                          {det.icon}
                        </div>
                        <div>
                          <h4 className="font-bold text-sm text-gray-900 dark:text-white leading-tight">{det.title}</h4>
                          <span className="text-[10px] font-bold text-gray-500 uppercase tracking-widest">{det.category}</span>
                        </div>
                      </div>
                      <span className={`px-2.5 py-1 rounded-full text-xs font-black border ${det.badgeClass} shadow-sm`}>
                        {items.length}
                      </span>
                    </div>

                    {/* List of Matches */}
                    <ul className="space-y-2 mb-4">
                      {displayItems.map((item, idx) => {
                        const isItemCopied = copiedId === `${det.id}-${idx}`;
                        
                        // Highlight search term if active
                        let displayNode: React.ReactNode = item;
                        if (searchTerm && item.toLowerCase().includes(searchTerm.toLowerCase())) {
                          const parts = item.split(new RegExp(`(${searchTerm})`, 'gi'));
                          displayNode = parts.map((part, i) => 
                            part.toLowerCase() === searchTerm.toLowerCase() 
                              ? <span key={i} className="bg-yellow-200 text-yellow-900 dark:bg-yellow-900/50 dark:text-yellow-200 rounded px-0.5">{part}</span> 
                              : part
                          );
                        }

                        return (
                          <li 
                            key={idx}
                            className="group/item flex justify-between items-center bg-gray-50/80 dark:bg-[#09090B]/80 hover:bg-white dark:hover:bg-gray-800 p-2.5 rounded-xl text-xs font-mono text-gray-800 dark:text-gray-200 border border-gray-200/50 dark:border-gray-800/50 transition-all shadow-sm hover:shadow-md"
                          >
                            <span className="truncate pr-2" title={item}>{displayNode}</span>
                            <button
                              onClick={() => handleCopy(item, `${det.id}-${idx}`)}
                              className="opacity-0 group-hover/item:opacity-100 p-1.5 rounded-md hover:bg-gray-100 dark:hover:bg-gray-700 text-gray-500 hover:text-indigo-600 dark:hover:text-indigo-400 transition-all flex-shrink-0"
                              title="Copy value"
                            >
                              {isItemCopied ? <Check className="w-3.5 h-3.5 text-emerald-500" /> : <Copy className="w-3.5 h-3.5" />}
                            </button>
                          </li>
                        );
                      })}
                    </ul>
                  </div>

                  {/* Card Footer Actions */}
                  <div className="flex items-center gap-2 mt-2">
                    {hasMore && (
                      <button
                        onClick={() => toggleExpand(det.id)}
                        className="flex-1 py-2 rounded-xl bg-gray-100/50 dark:bg-gray-800/30 hover:bg-gray-200 dark:hover:bg-gray-800 text-xs font-bold text-gray-600 dark:text-gray-400 transition-colors flex items-center justify-center gap-1.5"
                      >
                        {isExpanded ? (
                          <><ChevronUp className="w-3.5 h-3.5" /> Collapse</>
                        ) : (
                          <><ChevronDown className="w-3.5 h-3.5" /> Show {items.length - 3} More</>
                        )}
                      </button>
                    )}
                    
                    <button
                      onClick={() => handleCopy(items.join('\n'), `all-${det.id}`)}
                      className={`${hasMore ? 'flex-1' : 'w-full'} py-2 rounded-xl bg-indigo-50 dark:bg-indigo-950/30 hover:bg-indigo-100 dark:hover:bg-indigo-900/50 text-xs font-bold text-indigo-600 dark:text-indigo-400 transition-colors flex items-center justify-center gap-1.5 border border-indigo-100 dark:border-indigo-800/50`}
                    >
                      {allCopied ? <Check className="w-3.5 h-3.5 text-emerald-500" /> : <Copy className="w-3.5 h-3.5" />}
                      {allCopied ? 'Copied All!' : 'Copy All'}
                    </button>
                  </div>
                </motion.div>
              );
            })}
          </AnimatePresence>
        </motion.div>
      )}
    </div>
  );
};
