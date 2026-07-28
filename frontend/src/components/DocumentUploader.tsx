import React, { useState, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { UploadCloud, FileText, FileCode, Terminal, FileSpreadsheet, Type, RefreshCw, Sparkles } from 'lucide-react';
import toast from 'react-hot-toast';
import { type UploadedFileMeta } from '../services/api';

// Interactive Sample Texts for instant demos
const SAMPLES = [
  {
    id: 'offer',
    label: 'Offer Letter',
    icon: <FileText className="w-4 h-4 text-emerald-500" />,
    text: `CONFIDENTIAL - EMPLOYMENT OFFER
Date: 2026-07-28
To: jane.doe@example.com, Phone: +1 555-0198
Dear Jane, we are pleased to offer you the position of Lead SRE. Your compensation will be deposited to your PAN ABCD1234E linked account. Background check cleared via Aadhaar 1234 5678 9012.`
  },
  {
    id: 'devops',
    label: 'Server Audit Log',
    icon: <Terminal className="w-4 h-4 text-indigo-500" />,
    text: `[2026-07-28 08:15:32] ALERT: Failed SSH login attempt from IP 192.168.1.104 and IPv6 2001:0db8:85a3:0000:0000:8a2e:0370:7334.
Server MAC address 00:1B:44:11:3A:B7 reported high CPU usage at #server-outage #devops-alert.
Check log file at /var/log/nginx/error.log or visit documentation at https://internal.devops.corp/monitor?id=9928.
Contact Lead SRE subodh@enterprise.io or call support +1 (555) 019-2834 immediately.`
  },
  {
    id: 'financial',
    label: 'Financial Audit',
    icon: <FileSpreadsheet className="w-4 h-4 text-amber-500" />,
    text: `CONFIDENTIAL FINANCIAL AUDIT REPORT - Q3 2026
Vendor: Apex Global Solutions | GST: 27AAPFU0939F1ZV | PAN: ABCDE1234F
Payment processed via corporate Mastercard 5412-7512-3412-3456 and Visa 4000-1234-5678-9010.
Invoice #INV-2026-009 sent to finance@apex-solutions.co.in. Billing address Pin Code: 400001.
Vehicle registration for transit: MH-12-DE-1432.`
  },
  {
    id: 'code',
    label: 'Source Code',
    icon: <FileCode className="w-4 h-4 text-cyan-500" />,
    text: `import React, { useState } from 'react';
// Highlight colors: #4F46E5, #06B6D4
export const analyzeData = async (payload: any) => {
  const url = "https://api.github.com/v1/analyze";
  let result = null;
  if (payload.id) { return await fetch(url); }
  return result;
}
#typescript #react`
  }
];

interface Props {
  onUpload: (text: string, meta: UploadedFileMeta | null) => void;
  isAnalyzing: boolean;
}

export const DocumentUploader: React.FC<Props> = ({ onUpload, isAnalyzing }) => {
  const [dragActive, setDragActive] = useState(false);
  const [activeTab, setActiveTab] = useState<'upload' | 'paste'>('upload');
  const [pasteText, setPasteText] = useState('');
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleDrag = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === 'dragenter' || e.type === 'dragover') setDragActive(true);
    else if (e.type === 'dragleave') setDragActive(false);
  };

  const processFile = async (file: File) => {
    try {
      const text = await file.text();
      const meta: UploadedFileMeta = {
        name: file.name,
        size: file.size,
        type: file.type || 'text/plain',
        extension: file.name.split('.').pop() || '',
        extractedText: text
      };
      onUpload(text, meta);
      toast.success(`Successfully extracted ${file.size} bytes from ${file.name}`);
    } catch (error) {
      toast.error('Failed to read file. Please ensure it is a text-based format (TXT, JSON, CSV, LOG, Code).');
    }
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      processFile(e.dataTransfer.files[0]);
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    e.preventDefault();
    if (e.target.files && e.target.files[0]) {
      processFile(e.target.files[0]);
    }
  };

  const handlePasteSubmit = () => {
    if (!pasteText.trim()) {
      toast.error('Please paste some text first');
      return;
    }
    onUpload(pasteText, null);
  };

  return (
    <div className="w-full max-w-4xl mx-auto space-y-6">
      <div className="flex justify-center mb-8">
        <div className="inline-flex bg-gray-100/80 dark:bg-gray-800/80 p-1.5 rounded-2xl backdrop-blur-md border border-gray-200/50 dark:border-gray-700/50 shadow-inner">
          <button
            onClick={() => setActiveTab('upload')}
            className={`px-6 py-2.5 rounded-xl text-sm font-bold transition-all ${
              activeTab === 'upload' 
                ? 'bg-white dark:bg-gray-700 text-indigo-600 dark:text-indigo-400 shadow-md scale-100' 
                : 'text-gray-500 hover:text-gray-700 dark:hover:text-gray-300 scale-95'
            }`}
          >
            Drag & Drop File
          </button>
          <button
            onClick={() => setActiveTab('paste')}
            className={`px-6 py-2.5 rounded-xl text-sm font-bold transition-all ${
              activeTab === 'paste' 
                ? 'bg-white dark:bg-gray-700 text-indigo-600 dark:text-indigo-400 shadow-md scale-100' 
                : 'text-gray-500 hover:text-gray-700 dark:hover:text-gray-300 scale-95'
            }`}
          >
            Paste Text Payload
          </button>
        </div>
      </div>

      <AnimatePresence mode="wait">
        {activeTab === 'upload' ? (
          <motion.div
            key="upload"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className={`relative group rounded-3xl border-2 border-dashed transition-all duration-300 ${
              dragActive 
                ? 'border-indigo-500 bg-indigo-500/10' 
                : 'border-gray-300 dark:border-gray-700 bg-white/40 dark:bg-[#09090B]/40 hover:bg-gray-50 dark:hover:bg-[#111827]/60'
            } backdrop-blur-xl p-12 text-center cursor-pointer overflow-hidden shadow-xl`}
            onDragEnter={handleDrag}
            onDragLeave={handleDrag}
            onDragOver={handleDrag}
            onDrop={handleDrop}
            onClick={() => fileInputRef.current?.click()}
          >
            <div className="absolute inset-0 bg-gradient-to-br from-indigo-500/5 via-purple-500/5 to-cyan-500/5 pointer-events-none" />
            
            <div className="relative z-10 flex flex-col items-center justify-center space-y-4">
              <div className="w-20 h-20 rounded-full bg-gradient-to-tr from-indigo-100 to-cyan-100 dark:from-indigo-900/40 dark:to-cyan-900/40 border border-indigo-200 dark:border-indigo-800 flex items-center justify-center shadow-inner group-hover:scale-110 transition-transform duration-500">
                <UploadCloud className="w-10 h-10 text-indigo-600 dark:text-indigo-400" />
              </div>
              
              <div>
                <h3 className="text-xl font-black text-gray-900 dark:text-white">
                  Drop your document here
                </h3>
                <p className="text-sm text-gray-500 dark:text-gray-400 mt-2 max-w-sm mx-auto leading-relaxed">
                  Support for PDF, DOCX, TXT, CSV, JSON, LOG, Code, and more. 
                  <br />Max file size: 50MB. <span className="text-emerald-500 font-medium">100% Client-Side Privacy.</span>
                </p>
              </div>

              <div className="pt-4 flex items-center gap-3">
                <button className="px-6 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-sm font-bold shadow-lg shadow-indigo-500/25 transition-all">
                  Browse Files
                </button>
              </div>
            </div>

            <input
              ref={fileInputRef}
              type="file"
              className="hidden"
              multiple={false}
              onChange={handleChange}
              accept=".txt,.csv,.json,.xml,.log,.md,.js,.ts,.jsx,.tsx,.java,.py,.html,.css,.sql"
            />
          </motion.div>
        ) : (
          <motion.div
            key="paste"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="glass-card rounded-3xl p-6 border border-gray-200/80 dark:border-gray-800/80 shadow-xl"
          >
            <div className="flex justify-between items-center mb-4">
              <div className="flex items-center gap-2">
                <Type className="w-5 h-5 text-indigo-500" />
                <h3 className="text-lg font-bold text-gray-900 dark:text-white">Raw Text Analysis</h3>
              </div>
              <button
                onClick={handlePasteSubmit}
                disabled={!pasteText.trim() || isAnalyzing}
                className="px-5 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-sm font-bold shadow-lg shadow-indigo-500/25 transition-all disabled:opacity-50 flex items-center gap-2"
              >
                {isAnalyzing ? <RefreshCw className="w-4 h-4 animate-spin" /> : <Sparkles className="w-4 h-4" />}
                Analyze Text
              </button>
            </div>
            <textarea
              value={pasteText}
              onChange={(e) => setPasteText(e.target.value)}
              placeholder="Paste email threads, logs, or raw JSON payloads here..."
              className="w-full h-64 p-4 rounded-xl bg-gray-50 dark:bg-[#09090B] border border-gray-200 dark:border-gray-800 text-sm font-mono focus:outline-none focus:border-indigo-500 dark:focus:border-indigo-500 resize-y custom-scrollbar"
            />
          </motion.div>
        )}
      </AnimatePresence>

      <div className="pt-8 pb-4">
        <div className="text-center mb-5">
          <span className="text-xs font-bold uppercase tracking-widest text-gray-400">Or Try Interactive Demos</span>
        </div>
        <div className="flex flex-wrap justify-center gap-3">
          {SAMPLES.map((sample) => (
            <motion.button
              key={sample.id}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => onUpload(sample.text, { name: `${sample.label}.txt`, size: sample.text.length, type: 'text/plain', extension: 'txt', extractedText: sample.text })}
              className="px-4 py-2.5 rounded-xl glass-card border border-gray-200/50 dark:border-gray-700/50 hover:border-indigo-500/50 dark:hover:border-indigo-500/50 transition-all flex items-center gap-2 shadow-sm"
            >
              <div className="p-1.5 rounded-lg bg-gray-100 dark:bg-gray-800">
                {sample.icon}
              </div>
              <span className="text-sm font-bold text-gray-700 dark:text-gray-200">{sample.label}</span>
            </motion.button>
          ))}
        </div>
      </div>
    </div>
  );
};
