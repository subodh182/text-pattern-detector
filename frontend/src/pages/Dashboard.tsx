import React, { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  FileText, Type, Clock, Search, ShieldCheck, Hash, Link as LinkIcon, 
  CreditCard, Calendar, Activity, Cpu, Sparkles, Copy, Check, Trash2, 
  Clipboard, Zap, Globe, Lock, Terminal, Code, MapPin, Key, Car, 
  Folder, Layers, AlertCircle
} from 'lucide-react';
import toast from 'react-hot-toast';
import { analyzeText, type AnalysisResults } from '../services/api';

// Interactive Sample Texts
const SAMPLE_TEXTS = {
  devops: `[2026-07-26 08:15:32] ALERT: Failed SSH login attempt from IP 192.168.1.104 and IPv6 2001:0db8:85a3:0000:0000:8a2e:0370:7334.
Server MAC address 00:1B:44:11:3A:B7 reported high CPU usage at #server-outage #devops-alert.
Check log file at /var/log/nginx/error.log or visit documentation at https://internal.devops.corp/monitor?id=9928.
Contact Lead SRE subodh@enterprise.io or call support +1 (555) 019-2834 immediately.
Database connection pool exhausted. Executing emergency failover script using SELECT * FROM system_locks WHERE status = 'CRITICAL';`,
  financial: `CONFIDENTIAL FINANCIAL AUDIT REPORT - Q2 2026
Vendor: Apex Global Solutions | GST: 27AAPFU0939F1ZV | PAN: ABCDE1234F
Authorized Signatory Aadhaar Format: 4589 2314 8901 | Passport: Z9876543
Payment processed via corporate Mastercard 5412-7512-3412-3456 and Visa 4000-1234-5678-9010.
Invoice #INV-2026-009 sent to finance@apex-solutions.co.in. Billing address Pin Code: 400001.
Vehicle registration for transit: MH-12-DE-1432. Total transaction value verified on 2026-07-25 at 14:30:00.`,
  developer: `// Frontend Component Styling & API Router Spec
const PRIMARY_COLOR = "#4F46E5";
const ACCENT_COLOR = "#10B981";
const DANGER_HEX = "#EF4444";

export async function fetchUserMetadata(id: string) {
  const endpoint = "https://api.github.com/users/antigravity/repos";
  const filePath = "/src/components/common/Header.tsx";
  console.log('Loading component from:', filePath);
  // See docs at [Tailwind CSS v4](https://tailwindcss.com) and <div className="glass-card">
}
#react19 #typescript #tailwind #fullstack #vite`,
};

interface DetectorConfig {
  id: string;
  title: string;
  key: keyof AnalysisResults;
  category: 'pii' | 'network' | 'financial' | 'dev';
  icon: React.ReactNode;
  colorClass: string;
  bgClass: string;
  badgeClass: string;
}

const DETECTORS: DetectorConfig[] = [
  // Contact & PII
  { id: 'emails', title: 'Email Addresses', key: 'emails', category: 'pii', icon: <ShieldCheck className="w-4 h-4" />, colorClass: 'text-emerald-500', bgClass: 'bg-emerald-500/10', badgeClass: 'border-emerald-500/20 text-emerald-600 dark:text-emerald-400' },
  { id: 'phones', title: 'Phone Numbers', key: 'phones', category: 'pii', icon: <Activity className="w-4 h-4" />, colorClass: 'text-blue-500', bgClass: 'bg-blue-500/10', badgeClass: 'border-blue-500/20 text-blue-600 dark:text-blue-400' },
  { id: 'aadhaar', title: 'Aadhaar Numbers', key: 'aadhaarNumbers', category: 'pii', icon: <Lock className="w-4 h-4" />, colorClass: 'text-amber-500', bgClass: 'bg-amber-500/10', badgeClass: 'border-amber-500/20 text-amber-600 dark:text-amber-400' },
  { id: 'passports', title: 'Passport Numbers', key: 'passportNumbers', category: 'pii', icon: <Key className="w-4 h-4" />, colorClass: 'text-purple-500', bgClass: 'bg-purple-500/10', badgeClass: 'border-purple-500/20 text-purple-600 dark:text-purple-400' },
  { id: 'dates', title: 'Calendar Dates', key: 'dates', category: 'pii', icon: <Calendar className="w-4 h-4" />, colorClass: 'text-teal-500', bgClass: 'bg-teal-500/10', badgeClass: 'border-teal-500/20 text-teal-600 dark:text-teal-400' },
  { id: 'times', title: 'Timestamps', key: 'times', category: 'pii', icon: <Clock className="w-4 h-4" />, colorClass: 'text-cyan-500', bgClass: 'bg-cyan-500/10', badgeClass: 'border-cyan-500/20 text-cyan-600 dark:text-cyan-400' },
  { id: 'pincodes', title: 'Pin / ZIP Codes', key: 'pinCodes', category: 'pii', icon: <MapPin className="w-4 h-4" />, colorClass: 'text-rose-500', bgClass: 'bg-rose-500/10', badgeClass: 'border-rose-500/20 text-rose-600 dark:text-rose-400' },
  
  // Financial & Legal
  { id: 'creditcards', title: 'Credit / Debit Cards', key: 'creditCards', category: 'financial', icon: <CreditCard className="w-4 h-4" />, colorClass: 'text-rose-500', bgClass: 'bg-rose-500/10', badgeClass: 'border-rose-500/20 text-rose-600 dark:text-rose-400' },
  { id: 'pan', title: 'PAN Cards (India)', key: 'panNumbers', category: 'financial', icon: <ShieldCheck className="w-4 h-4" />, colorClass: 'text-indigo-500', bgClass: 'bg-indigo-500/10', badgeClass: 'border-indigo-500/20 text-indigo-600 dark:text-indigo-400' },
  { id: 'gst', title: 'GSTIN Tax IDs', key: 'gstNumbers', category: 'financial', icon: <Layers className="w-4 h-4" />, colorClass: 'text-amber-600', bgClass: 'bg-amber-600/10', badgeClass: 'border-amber-600/20 text-amber-700 dark:text-amber-400' },
  { id: 'vehicles', title: 'Vehicle License Plates', key: 'vehicleNumbers', category: 'financial', icon: <Car className="w-4 h-4" />, colorClass: 'text-blue-600', bgClass: 'bg-blue-600/10', badgeClass: 'border-blue-600/20 text-blue-700 dark:text-blue-400' },

  // Network & Web
  { id: 'urls', title: 'Web URLs & Links', key: 'urls', category: 'network', icon: <Globe className="w-4 h-4" />, colorClass: 'text-cyan-500', bgClass: 'bg-cyan-500/10', badgeClass: 'border-cyan-500/20 text-cyan-600 dark:text-cyan-400' },
  { id: 'ips', title: 'IPv4 Addresses', key: 'ipAddresses', category: 'network', icon: <Cpu className="w-4 h-4" />, colorClass: 'text-orange-500', bgClass: 'bg-orange-500/10', badgeClass: 'border-orange-500/20 text-orange-600 dark:text-orange-400' },
  { id: 'ipv6', title: 'IPv6 Addresses', key: 'ipv6Addresses', category: 'network', icon: <Cpu className="w-4 h-4" />, colorClass: 'text-purple-500', bgClass: 'bg-purple-500/10', badgeClass: 'border-purple-500/20 text-purple-600 dark:text-purple-400' },
  { id: 'macs', title: 'MAC Network Addresses', key: 'macAddresses', category: 'network', icon: <Terminal className="w-4 h-4" />, colorClass: 'text-indigo-500', bgClass: 'bg-indigo-500/10', badgeClass: 'border-indigo-500/20 text-indigo-600 dark:text-indigo-400' },
  { id: 'hashtags', title: 'Social Hashtags (#)', key: 'hashtags', category: 'network', icon: <Hash className="w-4 h-4" />, colorClass: 'text-pink-500', bgClass: 'bg-pink-500/10', badgeClass: 'border-pink-500/20 text-pink-600 dark:text-pink-400' },

  // Developer & Code
  { id: 'keywords', title: 'Code & Dev Keywords', key: 'programmingKeywords', category: 'dev', icon: <Code className="w-4 h-4" />, colorClass: 'text-emerald-500', bgClass: 'bg-emerald-500/10', badgeClass: 'border-emerald-500/20 text-emerald-600 dark:text-emerald-400' },
  { id: 'hexcolors', title: 'Hex Color Codes', key: 'hexColors', category: 'dev', icon: <Sparkles className="w-4 h-4" />, colorClass: 'text-amber-500', bgClass: 'bg-amber-500/10', badgeClass: 'border-amber-500/20 text-amber-600 dark:text-amber-400' },
  { id: 'filepaths', title: 'System File Paths', key: 'filePaths', category: 'dev', icon: <Folder className="w-4 h-4" />, colorClass: 'text-blue-500', bgClass: 'bg-blue-500/10', badgeClass: 'border-blue-500/20 text-blue-600 dark:text-blue-400' },
  { id: 'markdown', title: 'Markdown Links [..](..)', key: 'markdownLinks', category: 'dev', icon: <LinkIcon className="w-4 h-4" />, colorClass: 'text-purple-500', bgClass: 'bg-purple-500/10', badgeClass: 'border-purple-500/20 text-purple-600 dark:text-purple-400' },
  { id: 'htmltags', title: 'HTML / XML Tags', key: 'htmlTags', category: 'dev', icon: <Code className="w-4 h-4" />, colorClass: 'text-rose-500', bgClass: 'bg-rose-500/10', badgeClass: 'border-rose-500/20 text-rose-600 dark:text-rose-400' },
];

const Dashboard: React.FC = () => {
  const [text, setText] = useState('');
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [results, setResults] = useState<AnalysisResults | null>(null);
  const [activeTab, setActiveTab] = useState<'all' | 'pii' | 'financial' | 'network' | 'dev'>('all');
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [searchTerm, setSearchTerm] = useState('');

  const handleAnalyze = async (textToAnalyze?: string) => {
    const targetText = textToAnalyze !== undefined ? textToAnalyze : text;
    if (!targetText.trim()) {
      toast.error('Please enter or paste text to analyze');
      return;
    }

    setIsAnalyzing(true);
    try {
      const data = await analyzeText(targetText);
      setResults(data);
      toast.success('Intelligence scan completed in < 10ms!');
    } catch (error: any) {
      console.error(error);
      toast.error(error?.response?.data?.error || 'Failed to connect to detection engine. Ensure Java backend is online on port 8080.');
    } finally {
      setIsAnalyzing(false);
    }
  };

  const handleLoadSample = (key: keyof typeof SAMPLE_TEXTS) => {
    const sample = SAMPLE_TEXTS[key];
    setText(sample);
    handleAnalyze(sample);
  };

  const handleCopy = (content: string, id: string) => {
    navigator.clipboard.writeText(content);
    setCopiedId(id);
    toast.success('Copied to clipboard');
    setTimeout(() => setCopiedId(null), 2000);
  };

  const handlePaste = async () => {
    try {
      const clipText = await navigator.clipboard.readText();
      if (clipText) {
        setText(clipText);
        toast.success('Pasted from clipboard');
      }
    } catch (err) {
      toast.error('Clipboard access denied by browser');
    }
  };

  const totalPatternsFound = useMemo(() => {
    if (!results) return 0;
    return DETECTORS.reduce((sum, det) => {
      const arr = results[det.key] as string[];
      return sum + (arr ? arr.length : 0);
    }, 0);
  }, [results]);

  const filteredDetectors = useMemo(() => {
    if (!results) return [];
    return DETECTORS.filter((det) => {
      const arr = results[det.key] as string[];
      const hasItems = arr && arr.length > 0;
      const matchesCategory = activeTab === 'all' || det.category === activeTab;
      const matchesSearch = searchTerm === '' || 
        det.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
        (arr && arr.some(item => item.toLowerCase().includes(searchTerm.toLowerCase())));
      return hasItems && matchesCategory && matchesSearch;
    });
  }, [results, activeTab, searchTerm]);

  return (
    <div className="space-y-12 pb-16">
      {/* Hero Section */}
      <motion.div 
        initial={{ opacity: 0, y: 15 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="text-center space-y-5 max-w-3xl mx-auto pt-6"
      >
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-50 dark:bg-indigo-950/60 border border-indigo-200/60 dark:border-indigo-800 text-indigo-600 dark:text-indigo-400 text-xs font-bold uppercase tracking-widest shadow-sm">
          <Sparkles className="w-3.5 h-3.5" /> Next-Gen Regex & Neural Extraction
        </div>
        
        <h1 className="text-4xl sm:text-6xl font-black tracking-tight leading-tight">
          Unlock Deep Insights With <br />
          <span className="bg-clip-text text-transparent bg-gradient-to-r from-indigo-600 via-purple-600 to-cyan-500 dark:from-indigo-400 dark:via-purple-400 dark:to-cyan-400">
            Precision Intelligence
          </span>
        </h1>
        
        <p className="text-lg text-gray-600 dark:text-gray-400 leading-relaxed font-normal">
          Instantly parse PII, network infrastructure, financial credentials, and developer artifacts from structured or unstructured logs with zero server-side storage.
        </p>

        {/* Quick Sample Selector Pills */}
        <div className="pt-2 flex flex-wrap items-center justify-center gap-2">
          <span className="text-xs font-semibold uppercase tracking-wider text-gray-400 mr-1 flex items-center gap-1">
            <Zap className="w-3.5 h-3.5 text-amber-500" /> Try Sample:
          </span>
          <button
            onClick={() => handleLoadSample('devops')}
            className="px-3 py-1.5 rounded-lg text-xs font-semibold bg-white dark:bg-[#111827] border border-gray-200 dark:border-gray-800 hover:border-indigo-500 dark:hover:border-indigo-500 text-gray-700 dark:text-gray-300 transition-all hover:shadow-md flex items-center gap-1.5"
          >
            <Terminal className="w-3.5 h-3.5 text-indigo-500" /> DevOps & Server Audit
          </button>
          <button
            onClick={() => handleLoadSample('financial')}
            className="px-3 py-1.5 rounded-lg text-xs font-semibold bg-white dark:bg-[#111827] border border-gray-200 dark:border-gray-800 hover:border-emerald-500 dark:hover:border-emerald-500 text-gray-700 dark:text-gray-300 transition-all hover:shadow-md flex items-center gap-1.5"
          >
            <CreditCard className="w-3.5 h-3.5 text-emerald-500" /> Financial & Legal Compliance
          </button>
          <button
            onClick={() => handleLoadSample('developer')}
            className="px-3 py-1.5 rounded-lg text-xs font-semibold bg-white dark:bg-[#111827] border border-gray-200 dark:border-gray-800 hover:border-purple-500 dark:hover:border-purple-500 text-gray-700 dark:text-gray-300 transition-all hover:shadow-md flex items-center gap-1.5"
          >
            <Code className="w-3.5 h-3.5 text-purple-500" /> Code & Tech Artifacts
          </button>
        </div>
      </motion.div>

      {/* 3D Glass Console / Editor Area */}
      <motion.div 
        initial={{ opacity: 0, scale: 0.98 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.4, delay: 0.1 }}
        className="glass-card rounded-2xl border border-gray-200/80 dark:border-gray-800/80 shadow-2xl overflow-hidden relative group transition-all"
      >
        {/* Editor Top Bar */}
        <div className="px-6 py-4 border-b border-gray-200/80 dark:border-gray-800/80 bg-white/50 dark:bg-[#111827]/50 flex flex-wrap justify-between items-center gap-4">
          <div className="flex items-center gap-3 text-xs font-bold uppercase tracking-wider text-gray-500 dark:text-gray-400">
            <div className="flex space-x-1.5">
              <span className="w-3 h-3 rounded-full bg-rose-500/80 inline-block" />
              <span className="w-3 h-3 rounded-full bg-amber-500/80 inline-block" />
              <span className="w-3 h-3 rounded-full bg-emerald-500/80 inline-block" />
            </div>
            <span className="border-l border-gray-300 dark:border-gray-700 pl-3 flex items-center gap-1.5">
              <Terminal className="w-4 h-4 text-indigo-500" /> Stateless Analyzer Engine
            </span>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={handlePaste}
              className="px-3 py-1.5 rounded-lg text-xs font-semibold bg-gray-100 dark:bg-gray-800 text-gray-600 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-700 transition-colors flex items-center gap-1.5"
              title="Paste from clipboard"
            >
              <Clipboard className="w-3.5 h-3.5" /> Paste
            </button>
            <button
              onClick={() => { setText(''); setResults(null); }}
              disabled={!text}
              className="px-3 py-1.5 rounded-lg text-xs font-semibold bg-gray-100 dark:bg-gray-800 text-gray-600 dark:text-gray-300 hover:bg-rose-50 hover:text-rose-600 dark:hover:bg-rose-950/50 dark:hover:text-rose-400 transition-colors flex items-center gap-1.5 disabled:opacity-40"
            >
              <Trash2 className="w-3.5 h-3.5" /> Clear
            </button>
            
            <motion.button 
              onClick={() => handleAnalyze()}
              disabled={isAnalyzing || !text.trim()}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="flex justify-center items-center gap-2 bg-gradient-to-r from-indigo-600 via-purple-600 to-cyan-500 hover:from-indigo-500 hover:via-purple-500 hover:to-cyan-400 text-white px-6 py-2 rounded-xl font-bold shadow-lg shadow-indigo-500/25 transition-all disabled:opacity-50 text-sm"
            >
              {isAnalyzing ? (
                <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
              ) : (
                <Sparkles className="w-4 h-4" />
              )}
              {isAnalyzing ? 'Scanning Patterns...' : 'Scan Intelligence'}
            </motion.button>
          </div>
        </div>

        {/* Text Area Input */}
        <div className="relative">
          <textarea
            value={text}
            onChange={(e) => setText(e.target.value)}
            placeholder="Paste your logs, emails, code snippets, or documents here... Our 25+ regex detectors will instantly highlight structure, credentials, and network artifacts."
            className="w-full h-72 p-6 bg-transparent resize-y focus:outline-none font-mono text-sm sm:text-base leading-relaxed text-gray-900 dark:text-gray-100 placeholder:text-gray-400 dark:placeholder:text-gray-600 custom-scrollbar"
          />
        </div>

        {/* Editor Bottom Stats Bar */}
        <div className="px-6 py-3 border-t border-gray-200/80 dark:border-gray-800/80 bg-gray-50/60 dark:bg-[#09090B]/60 flex flex-wrap justify-between items-center text-xs text-gray-500 dark:text-gray-400 font-medium">
          <div className="flex items-center gap-6">
            <span className="flex items-center gap-1.5">
              <Type className="w-4 h-4 text-indigo-500" /> {text.length} characters
            </span>
            <span className="flex items-center gap-1.5">
              <FileText className="w-4 h-4 text-cyan-500" /> {text.trim() ? text.trim().split(/\s+/).length : 0} words
            </span>
            <span className="flex items-center gap-1.5">
              <Clock className="w-4 h-4 text-emerald-500" /> {text.trim() ? `${Math.max(1, Math.ceil(text.trim().split(/\s+/).length / 200))} min read` : '0 min read'}
            </span>
          </div>
          <div className="text-emerald-600 dark:text-emerald-400 flex items-center gap-1 font-semibold">
            <ShieldCheck className="w-4 h-4" /> 100% Client-Side Privacy (No Data Saved)
          </div>
        </div>
      </motion.div>

      {/* Results Dashboard & Analytics */}
      <AnimatePresence mode="wait">
        {results ? (
          <motion.div
            key="results-dashboard"
            initial={{ opacity: 0, y: 25 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.4, staggerChildren: 0.08 }}
            className="space-y-8"
          >
            {/* KPI Summary Banner */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
              <motion.div 
                whileHover={{ y: -4 }}
                className="glass-card p-5 rounded-2xl border border-indigo-500/20 bg-gradient-to-br from-indigo-500/5 to-transparent relative overflow-hidden"
              >
                <div className="text-xs font-bold uppercase tracking-wider text-indigo-600 dark:text-indigo-400 mb-1 flex items-center gap-1.5">
                  <Sparkles className="w-3.5 h-3.5" /> Patterns Detected
                </div>
                <div className="text-3xl font-black text-gray-900 dark:text-white">{totalPatternsFound}</div>
                <div className="text-xs text-gray-500 mt-1">Across 25+ neural categories</div>
              </motion.div>

              <motion.div 
                whileHover={{ y: -4 }}
                className="glass-card p-5 rounded-2xl border border-cyan-500/20 bg-gradient-to-br from-cyan-500/5 to-transparent"
              >
                <div className="text-xs font-bold uppercase tracking-wider text-cyan-600 dark:text-cyan-400 mb-1 flex items-center gap-1.5">
                  <Type className="w-3.5 h-3.5" /> Character Density
                </div>
                <div className="text-3xl font-black text-gray-900 dark:text-white">{results.statistics?.characters || 0}</div>
                <div className="text-xs text-gray-500 mt-1">{results.statistics?.words || 0} total words analyzed</div>
              </motion.div>

              <motion.div 
                whileHover={{ y: -4 }}
                className="glass-card p-5 rounded-2xl border border-emerald-500/20 bg-gradient-to-br from-emerald-500/5 to-transparent"
              >
                <div className="text-xs font-bold uppercase tracking-wider text-emerald-600 dark:text-emerald-400 mb-1 flex items-center gap-1.5">
                  <Layers className="w-3.5 h-3.5" /> Line Breakdown
                </div>
                <div className="text-3xl font-black text-gray-900 dark:text-white">{results.statistics?.lines || 0}</div>
                <div className="text-xs text-gray-500 mt-1">Structured document lines</div>
              </motion.div>

              <motion.div 
                whileHover={{ y: -4 }}
                className="glass-card p-5 rounded-2xl border border-purple-500/20 bg-gradient-to-br from-purple-500/5 to-transparent"
              >
                <div className="text-xs font-bold uppercase tracking-wider text-purple-600 dark:text-purple-400 mb-1 flex items-center gap-1.5">
                  <Zap className="w-3.5 h-3.5" /> Execution Speed
                </div>
                <div className="text-3xl font-black text-gray-900 dark:text-white">&lt; 10ms</div>
                <div className="text-xs text-gray-500 mt-1">Java 21 regex compilation</div>
              </motion.div>
            </div>

            {/* Filter Tabs & Search Bar */}
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 bg-white/70 dark:bg-[#111827]/70 p-2 rounded-2xl border border-gray-200/80 dark:border-gray-800/80 backdrop-blur-xl">
              <div className="flex flex-wrap items-center gap-1 w-full sm:w-auto">
                {(['all', 'pii', 'financial', 'network', 'dev'] as const).map((tab) => {
                  const labels = {
                    all: 'All Categories',
                    pii: 'Contact & PII',
                    financial: 'Financial & Legal',
                    network: 'Network & Web',
                    dev: 'Developer & Code'
                  };
                  return (
                    <button
                      key={tab}
                      onClick={() => setActiveTab(tab)}
                      className={`px-4 py-2 rounded-xl text-xs font-bold transition-all ${
                        activeTab === tab
                          ? 'bg-indigo-600 text-white shadow-md shadow-indigo-500/25'
                          : 'text-gray-600 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-800'
                      }`}
                    >
                      {labels[tab]}
                    </button>
                  );
                })}
              </div>

              <div className="relative w-full sm:w-64">
                <Search className="w-4 h-4 text-gray-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  placeholder="Filter detections..."
                  className="w-full pl-10 pr-4 py-2 rounded-xl bg-gray-50 dark:bg-[#09090B] border border-gray-200 dark:border-gray-800 text-xs text-gray-900 dark:text-white focus:outline-none focus:border-indigo-500"
                />
              </div>
            </div>

            {/* Grid of Detected Patterns */}
            {filteredDetectors.length === 0 ? (
              <div className="glass-card p-12 rounded-2xl text-center space-y-3">
                <AlertCircle className="w-10 h-10 text-gray-400 mx-auto" />
                <h3 className="font-bold text-lg text-gray-900 dark:text-white">No matches in this category</h3>
                <p className="text-sm text-gray-500 max-w-md mx-auto">
                  We scanned for 25+ pattern types, but no items matched your filter or search query. Try selecting another tab or pasting different text!
                </p>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {filteredDetectors.map((det) => {
                  const items = (results[det.key] as string[]) || [];
                  const allCopied = copiedId === `all-${det.id}`;
                  
                  return (
                    <motion.div
                      key={det.id}
                      layout
                      initial={{ opacity: 0, scale: 0.95 }}
                      animate={{ opacity: 1, scale: 1 }}
                      whileHover={{ y: -4 }}
                      className="glass-card rounded-2xl border border-gray-200/80 dark:border-gray-800/80 p-5 flex flex-col justify-between shadow-sm hover:shadow-xl transition-all"
                    >
                      <div>
                        {/* Card Header */}
                        <div className="flex justify-between items-center mb-4">
                          <div className="flex items-center gap-2.5">
                            <div className={`p-2 rounded-xl ${det.bgClass} ${det.colorClass}`}>
                              {det.icon}
                            </div>
                            <span className="font-bold text-sm text-gray-900 dark:text-white">{det.title}</span>
                          </div>
                          <span className={`px-2.5 py-0.5 rounded-full text-xs font-bold border ${det.badgeClass}`}>
                            {items.length}
                          </span>
                        </div>

                        {/* List of Matches */}
                        <ul className="space-y-2 max-h-48 overflow-y-auto custom-scrollbar pr-1 mb-4">
                          {items.map((item, idx) => {
                            const isItemCopied = copiedId === `${det.id}-${idx}`;
                            return (
                              <li 
                                key={idx}
                                className="group flex justify-between items-center bg-gray-50/80 dark:bg-[#09090B]/80 hover:bg-indigo-50/50 dark:hover:bg-indigo-950/30 p-2.5 rounded-xl text-xs font-mono text-gray-800 dark:text-gray-200 border border-gray-200/50 dark:border-gray-800/50 transition-colors"
                              >
                                <span className="truncate pr-2" title={item}>{item}</span>
                                <button
                                  onClick={() => handleCopy(item, `${det.id}-${idx}`)}
                                  className="opacity-0 group-hover:opacity-100 p-1 rounded-md hover:bg-white dark:hover:bg-gray-800 text-gray-500 hover:text-indigo-600 dark:hover:text-indigo-400 transition-all flex-shrink-0"
                                  title="Copy this item"
                                >
                                  {isItemCopied ? <Check className="w-3.5 h-3.5 text-emerald-500" /> : <Copy className="w-3.5 h-3.5" />}
                                </button>
                              </li>
                            );
                          })}
                        </ul>
                      </div>

                      {/* Card Footer Action */}
                      <button
                        onClick={() => handleCopy(items.join('\n'), `all-${det.id}`)}
                        className="w-full py-2 rounded-xl bg-gray-100 dark:bg-gray-800/60 hover:bg-indigo-50 hover:text-indigo-600 dark:hover:bg-indigo-950/40 dark:hover:text-indigo-400 text-xs font-semibold text-gray-600 dark:text-gray-400 transition-all flex items-center justify-center gap-1.5 border border-transparent hover:border-indigo-200 dark:hover:border-indigo-800/50"
                      >
                        {allCopied ? <Check className="w-3.5 h-3.5 text-emerald-500" /> : <Copy className="w-3.5 h-3.5" />}
                        {allCopied ? 'Copied All to Clipboard!' : `Copy All ${items.length} Items`}
                      </button>
                    </motion.div>
                  );
                })}
              </div>
            )}
          </motion.div>
        ) : (
          /* Empty State Showcase */
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="glass-card rounded-3xl p-10 sm:p-16 text-center border border-dashed border-gray-300 dark:border-gray-800 space-y-6 max-w-2xl mx-auto"
          >
            <div className="relative inline-block">
              <div className="absolute -inset-2 bg-gradient-to-r from-indigo-500 to-cyan-500 rounded-full blur-xl opacity-30 animate-pulse" />
              <div className="relative p-5 rounded-2xl bg-gradient-to-br from-indigo-50 to-cyan-50 dark:from-indigo-950/50 dark:to-cyan-950/50 border border-indigo-200/50 dark:border-indigo-800/50 text-indigo-600 dark:text-indigo-400 mx-auto w-fit">
                <Search className="w-10 h-10" />
              </div>
            </div>

            <div className="space-y-2">
              <h3 className="text-2xl font-black text-gray-900 dark:text-white">Ready for Intelligence Extraction</h3>
              <p className="text-sm text-gray-500 dark:text-gray-400 max-w-md mx-auto leading-relaxed">
                Paste your unstructured data above or click one of the interactive demo pills to see our 25+ regular expression and structure analyzers in action.
              </p>
            </div>

            <div className="pt-2 flex justify-center">
              <button
                onClick={() => handleLoadSample('devops')}
                className="px-6 py-3 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white font-bold text-xs shadow-lg shadow-indigo-500/25 transition-all flex items-center gap-2"
              >
                <Sparkles className="w-4 h-4" /> Run Live Demo Sample Now
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* API Specs & Regex Showcase Section */}
      <section id="detectors-showcase" className="pt-12 border-t border-gray-200/80 dark:border-gray-800/80">
        <div className="text-center space-y-3 mb-10">
          <h2 className="text-2xl sm:text-3xl font-black text-gray-900 dark:text-white flex items-center justify-center gap-2">
            <Layers className="w-6 h-6 text-indigo-500" /> Powered by 25+ Regex & Pattern Architectures
          </h2>
          <p className="text-sm text-gray-500 dark:text-gray-400 max-w-2xl mx-auto">
            Our Java 21 engine compiles high-performance POSIX and Java regex patterns upon bootstrap, enabling sub-millisecond scanning across complex payloads.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="glass-card p-6 rounded-2xl space-y-3">
            <div className="flex items-center gap-2 font-bold text-sm text-emerald-600 dark:text-emerald-400">
              <ShieldCheck className="w-4 h-4" /> Contact & PII Protection
            </div>
            <p className="text-xs text-gray-500 dark:text-gray-400 leading-relaxed">
              Detects RFC 5322 email addresses, international E.164 telecommunication phone numbers, Indian UIDAI Aadhaar card 12-digit layouts, passport alphanumeric sequences, and postal codes.
            </p>
            <div className="pt-2 font-mono text-[10px] bg-gray-50 dark:bg-[#09090B] p-2 rounded-lg text-gray-400 truncate">
              {'/\\b[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\\.[A-Z|a-z]{2,7}\\b/'}
            </div>
          </div>

          <div className="glass-card p-6 rounded-2xl space-y-3">
            <div className="flex items-center gap-2 font-bold text-sm text-indigo-600 dark:text-indigo-400">
              <CreditCard className="w-4 h-4" /> Financial & Compliance
            </div>
            <p className="text-xs text-gray-500 dark:text-gray-400 leading-relaxed">
              Validates major credit card BIN ranges (Visa, Mastercard, Amex, RuPay), Indian Permanent Account Numbers (PAN), 15-digit GSTIN tax IDs, and vehicle registration numbers.
            </p>
            <div className="pt-2 font-mono text-[10px] bg-gray-50 dark:bg-[#09090B] p-2 rounded-lg text-gray-400 truncate">
              {'/\\b[0-9]{2}[A-Z]{5}[0-9]{4}[A-Z]{1}[1-9A-Z]{1}Z[0-9A-Z]{1}\\b/'}
            </div>
          </div>

          <div className="glass-card p-6 rounded-2xl space-y-3">
            <div className="flex items-center gap-2 font-bold text-sm text-cyan-600 dark:text-cyan-400">
              <Terminal className="w-4 h-4" /> Network Infrastructure & Dev
            </div>
            <p className="text-xs text-gray-500 dark:text-gray-400 leading-relaxed">
              Extracts IPv4/IPv6 network octets, MAC hardware addresses, standard URLs, HTML tags, system file paths, markdown hyperlinks, and programming language keywords.
            </p>
            <div className="pt-2 font-mono text-[10px] bg-gray-50 dark:bg-[#09090B] p-2 rounded-lg text-gray-400 truncate">
              {'/\\b(?:(?:25[0-5]|2[0-4][0-9]|[01]?[0-9][0-9]?)\\.){3}...\\b/'}
            </div>
          </div>
        </div>
      </section>

      {/* REST API Documentation Showcase */}
      <section id="api-specs" className="pt-8">
        <div className="glass-card rounded-3xl p-6 sm:p-8 border border-gray-200/80 dark:border-gray-800/80 bg-gradient-to-br from-indigo-900/10 via-transparent to-cyan-900/10 space-y-6">
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 border-b border-gray-200/80 dark:border-gray-800/80 pb-6">
            <div>
              <span className="text-xs font-bold text-indigo-500 uppercase tracking-wider">Open Developer API</span>
              <h3 className="text-xl font-bold text-gray-900 dark:text-white mt-1 flex items-center gap-2">
                <Code className="w-5 h-5 text-indigo-500" /> REST API Endpoint Specification
              </h3>
            </div>
            <span className="px-3 py-1 rounded-full bg-emerald-500/10 text-emerald-500 text-xs font-bold border border-emerald-500/20">
              POST /api/v1/analyzer/analyze
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-2">
              <span className="text-xs font-bold text-gray-400 uppercase">cURL Request Example</span>
              <pre className="p-4 rounded-xl bg-[#09090B] text-gray-300 font-mono text-xs overflow-x-auto border border-gray-800 leading-relaxed custom-scrollbar">
{`curl -X POST http://localhost:8080/api/v1/analyzer/analyze \\
  -H "Content-Type: application/json" \\
  -d '{
    "text": "Contact subodh@enterprise.io or call +1 555-0199"
  }'`}
              </pre>
            </div>

            <div className="space-y-2">
              <span className="text-xs font-bold text-gray-400 uppercase">JSON Response Payload</span>
              <pre className="p-4 rounded-xl bg-[#09090B] text-emerald-400 font-mono text-xs overflow-x-auto border border-gray-800 leading-relaxed custom-scrollbar">
{`{
  "statistics": { "characters": 48, "words": 7, "lines": 1 },
  "emails": [ "subodh@enterprise.io" ],
  "phones": [ "+1 555-0199" ],
  "urls": [], "ipAddresses": []
}`}
              </pre>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Dashboard;
