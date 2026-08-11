import React, { useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import { type AnalysisResults } from '../services/api';
import { Eye, Code, AlignLeft, Maximize2, Minimize2 } from 'lucide-react';

interface Props {
  text: string;
  results: AnalysisResults | null;
  fileName?: string;
  fileMeta?: any; // UploadedFileMeta
}

export const DocumentPreview: React.FC<Props> = ({ text, results, fileName, fileMeta }) => {
  const [activeTab, setActiveTab] = useState<'original' | 'preview' | 'code' | 'raw'>('preview');
  const [isExpanded, setIsExpanded] = useState(false);
  
  const isImage = fileName?.match(/\.(jpg|jpeg|png)$/i) || fileMeta?.type?.startsWith('image/');
  const isPdf = fileName?.match(/\.pdf$/i) || fileMeta?.type === 'application/pdf';

  // We build a list of all detected patterns and their associated colors
  const highlightMap = useMemo(() => {
    if (!results) return [];
    
    const mapping: Array<{ match: string; classNames: string; category: string }> = [];
    
    const addHighlights = (items: string[] | undefined, colorClass: string, category: string) => {
      if (!items) return;
      items.forEach(item => {
        // Only highlight if it's long enough to not aggressively false positive small substrings
        if (item && item.length >= 2) {
          mapping.push({ match: item, classNames: colorClass, category });
        }
      });
    };

    // Requested Colors:
    // Emails → Blue, Phones → Green, PAN → Purple, GST → Orange, URLs → Cyan, UPI → Pink, 
    // Credit Cards → Red, Dates → Yellow, Aadhaar → Indigo, Passport → Emerald, 
    // Vehicle Numbers → Violet, IP Address → Sky Blue
    
    addHighlights(results.emails, 'bg-blue-500/20 text-blue-700 dark:text-blue-300 border-blue-500/30', 'Email');
    addHighlights(results.phones, 'bg-emerald-500/20 text-emerald-700 dark:text-emerald-300 border-emerald-500/30', 'Phone'); // emerald maps to green
    addHighlights(results.panNumbers, 'bg-purple-500/20 text-purple-700 dark:text-purple-300 border-purple-500/30', 'PAN');
    addHighlights(results.gstNumbers, 'bg-orange-500/20 text-orange-700 dark:text-orange-300 border-orange-500/30', 'GST');
    addHighlights(results.urls, 'bg-cyan-500/20 text-cyan-700 dark:text-cyan-300 border-cyan-500/30', 'URL');
    addHighlights(results.upiIds, 'bg-pink-500/20 text-pink-700 dark:text-pink-300 border-pink-500/30', 'UPI');
    addHighlights(results.creditCards, 'bg-rose-500/20 text-rose-700 dark:text-rose-300 border-rose-500/30', 'Credit Card'); // rose maps to red
    addHighlights(results.dates, 'bg-yellow-500/20 text-yellow-700 dark:text-yellow-300 border-yellow-500/30', 'Date');
    addHighlights(results.aadhaarNumbers, 'bg-indigo-500/20 text-indigo-700 dark:text-indigo-300 border-indigo-500/30', 'Aadhaar');
    addHighlights(results.passports || results.passportNumbers, 'bg-emerald-600/20 text-emerald-800 dark:text-emerald-300 border-emerald-600/30', 'Passport');
    addHighlights(results.vehicleNumbers, 'bg-violet-500/20 text-violet-700 dark:text-violet-300 border-violet-500/30', 'Vehicle');
    addHighlights(results.ipAddresses, 'bg-sky-500/20 text-sky-700 dark:text-sky-300 border-sky-500/30', 'IPv4');
    addHighlights(results.ipv6Addresses, 'bg-sky-600/20 text-sky-800 dark:text-sky-300 border-sky-600/30', 'IPv6');
    addHighlights(results.programmingKeywords, 'bg-gray-500/20 text-gray-700 dark:text-gray-300 border-gray-500/30', 'Keyword');
    addHighlights(results.filePaths, 'bg-teal-500/20 text-teal-700 dark:text-teal-300 border-teal-500/30', 'File Path');
    addHighlights(results.macAddresses, 'bg-fuchsia-500/20 text-fuchsia-700 dark:text-fuchsia-300 border-fuchsia-500/30', 'MAC');

    // Sort mapping by length descending to replace larger overlapping strings first
    return mapping.sort((a, b) => b.match.length - a.match.length);
  }, [results]);

  const renderHighlightedText = () => {
    if (highlightMap.length === 0) return <>{text}</>;

    let processedText = text;
    // VERY simple robust tokenization replacing matches with a unique token, then splitting by token to render.
    // In a real huge app, we'd build an AST. For 10,000 chars this is perfectly performant.
    const tokens: Array<{ id: string, node: React.ReactNode }> = [];
    
    highlightMap.forEach((hl, idx) => {
      const tokenId = `__HL_TOKEN_${idx}__`;
      // Escape regex chars in match
      const escapedMatch = hl.match.replace(/[.*+?^$\{}()|[\]\\]/g, '\\$&');
      const regex = new RegExp(`(${escapedMatch})`, 'g');
      
      let replaced = false;
      processedText = processedText.replace(regex, () => {
        replaced = true;
        return tokenId;
      });

      if (replaced) {
        tokens.push({
          id: tokenId,
          node: (
            <span 
              key={idx} 
              className={`inline-block border rounded px-1 font-bold shadow-sm transition-transform hover:scale-105 cursor-default ${hl.classNames}`}
              title={`Detected: ${hl.category}`}
            >
              {hl.match}
            </span>
          )
        });
      }
    });

    // Now split the processedText by all tokens
    let currentString = processedText;

    // We need to iteratively split by tokens
    const splitByToken = (str: string, token: { id: string, node: React.ReactNode }) => {
      const parts = str.split(token.id);
      const res: (string | React.ReactNode)[] = [];
      parts.forEach((p, i) => {
        res.push(p);
        if (i < parts.length - 1) {
          res.push(token.node);
        }
      });
      return res;
    };

    let segments: (string | React.ReactNode)[] = [currentString];

    tokens.forEach(token => {
      const newSegments: (string | React.ReactNode)[] = [];
      segments.forEach(seg => {
        if (typeof seg === 'string') {
          newSegments.push(...splitByToken(seg, token));
        } else {
          newSegments.push(seg);
        }
      });
      segments = newSegments;
    });

    return segments.map((seg, i) => <React.Fragment key={i}>{seg}</React.Fragment>);
  };

  return (
    <motion.div 
      layout
      className={`glass-card rounded-2xl border border-gray-200/80 dark:border-gray-800/80 shadow-xl overflow-hidden flex flex-col transition-all duration-300 ${isExpanded ? 'fixed inset-4 z-50 bg-white/95 dark:bg-gray-900/95 backdrop-blur-3xl' : 'h-[600px]'}`}
    >
      {/* Editor Header Bar */}
      <div className="flex justify-between items-center px-4 py-3 border-b border-gray-200/80 dark:border-gray-800/80 bg-gray-50/50 dark:bg-[#09090B]/50 backdrop-blur-md">
        <div className="flex items-center gap-2">
          <div className="flex space-x-1.5 mr-3">
            <span className="w-3 h-3 rounded-full bg-rose-500/80" />
            <span className="w-3 h-3 rounded-full bg-amber-500/80" />
            <span className="w-3 h-3 rounded-full bg-emerald-500/80" />
          </div>
          <span className="text-xs font-bold text-gray-500 uppercase tracking-widest border-l border-gray-300 dark:border-gray-700 pl-3">
            {fileName || 'Document.txt'}
          </span>
        </div>

        <div className="flex items-center gap-2">
          <div className="flex bg-gray-100 dark:bg-gray-800 p-1 rounded-xl">
            {(isImage || isPdf) && fileMeta?.blobUrl && (
              <button
                onClick={() => setActiveTab('original')}
                className={`px-3 py-1.5 text-xs font-bold rounded-lg flex items-center gap-1.5 transition-all ${activeTab === 'original' ? 'bg-white dark:bg-gray-700 text-indigo-600 dark:text-indigo-400 shadow-sm' : 'text-gray-500 hover:text-gray-700 dark:hover:text-gray-300'}`}
              >
                <Eye className="w-3.5 h-3.5" /> Original
              </button>
            )}
            <button
              onClick={() => setActiveTab('preview')}
              className={`px-3 py-1.5 text-xs font-bold rounded-lg flex items-center gap-1.5 transition-all ${activeTab === 'preview' ? 'bg-white dark:bg-gray-700 text-indigo-600 dark:text-indigo-400 shadow-sm' : 'text-gray-500 hover:text-gray-700 dark:hover:text-gray-300'}`}
            >
              <AlignLeft className="w-3.5 h-3.5" /> Smart View
            </button>
            <button
              onClick={() => setActiveTab('raw')}
              className={`px-3 py-1.5 text-xs font-bold rounded-lg flex items-center gap-1.5 transition-all ${activeTab === 'raw' ? 'bg-white dark:bg-gray-700 text-indigo-600 dark:text-indigo-400 shadow-sm' : 'text-gray-500 hover:text-gray-700 dark:hover:text-gray-300'}`}
            >
              <AlignLeft className="w-3.5 h-3.5" /> Raw Text
            </button>
            <button
              onClick={() => setActiveTab('code')}
              className={`px-3 py-1.5 text-xs font-bold rounded-lg flex items-center gap-1.5 transition-all ${activeTab === 'code' ? 'bg-white dark:bg-gray-700 text-indigo-600 dark:text-indigo-400 shadow-sm' : 'text-gray-500 hover:text-gray-700 dark:hover:text-gray-300'}`}
            >
              <Code className="w-3.5 h-3.5" /> Code
            </button>
          </div>

          <button
            onClick={() => setIsExpanded(!isExpanded)}
            className="p-1.5 ml-2 rounded-lg bg-gray-100 dark:bg-gray-800 text-gray-500 hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors"
          >
            {isExpanded ? <Minimize2 className="w-4 h-4" /> : <Maximize2 className="w-4 h-4" />}
          </button>
        </div>
      </div>

      {/* Editor Content Area */}
      <div className="flex-1 overflow-y-auto p-6 bg-white/40 dark:bg-[#09090B]/40 custom-scrollbar relative">
        {activeTab === 'original' && fileMeta?.blobUrl && (
          <div className="flex justify-center items-center w-full h-full min-h-[400px]">
            {isImage ? (
              <img src={fileMeta.blobUrl} alt={fileName} className="max-w-full rounded-xl border border-gray-200/50 shadow-md" />
            ) : (
              <iframe src={fileMeta.blobUrl} className="w-full h-full min-h-[500px] rounded-xl border border-gray-200/50 shadow-md" title={fileName} />
            )}
          </div>
        )}

        {activeTab === 'preview' && (
          <div className="whitespace-pre-wrap font-sans text-sm leading-relaxed text-gray-800 dark:text-gray-200">
            {results?.extractionFailed ? (
               <div className="text-center p-8 text-rose-500 bg-rose-50 dark:bg-rose-900/10 rounded-xl border border-rose-200 dark:border-rose-800">
                 No readable text could be extracted from this document.
               </div>
            ) : renderHighlightedText()}
          </div>
        )}

        {activeTab === 'raw' && (
          <div className="whitespace-pre-wrap font-mono text-sm leading-relaxed text-gray-700 dark:text-gray-300">
            {results?.extractionFailed ? "No readable text could be extracted from this document." : text}
          </div>
        )}

        {activeTab === 'code' && (
          <pre className="font-mono text-xs sm:text-sm leading-relaxed text-emerald-600 dark:text-emerald-400">
            <code>{results?.extractionFailed ? "No readable text could be extracted from this document." : text}</code>
          </pre>
        )}
      </div>
    </motion.div>
  );
};
