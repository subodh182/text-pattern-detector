import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Terminal, Copy, Check, Server, Zap, Database, Globe } from 'lucide-react';
import toast from 'react-hot-toast';

export const APIDocumentation: React.FC = () => {
  const [copiedSection, setCopiedSection] = useState<string | null>(null);
  const [activeTab, setActiveTab] = useState<'request' | 'response'>('request');

  const handleCopy = (text: string, id: string) => {
    navigator.clipboard.writeText(text);
    setCopiedSection(id);
    toast.success('Copied to clipboard');
    setTimeout(() => setCopiedSection(null), 2000);
  };

  const endpoint = 'POST /api/v1/analyzer/analyze';
  const requestPayload = `{
  "text": "Your document content here...\\nContact: jane@example.com, +1 555-0198"
}`;
  
  const responsePayload = `{
  "statistics": {
    "characters": 75,
    "words": 9,
    "lines": 2,
    "readingTime": "1 min read"
  },
  "emails": ["jane@example.com"],
  "phones": ["+1 555-0198"],
  "dates": [],
  "urls": []
  // ... 25+ pattern arrays
}`;

  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      id="api-specs"
      className="w-full max-w-5xl mx-auto my-24 relative"
    >
      <div className="absolute top-0 right-0 -mr-32 -mt-32 w-96 h-96 rounded-full bg-indigo-500/10 blur-3xl pointer-events-none -z-10" />
      <div className="absolute bottom-0 left-0 -ml-32 -mb-32 w-96 h-96 rounded-full bg-cyan-500/10 blur-3xl pointer-events-none -z-10" />

      <div className="text-center mb-10">
        <h2 className="text-3xl font-black text-gray-900 dark:text-white mb-4 flex items-center justify-center gap-3">
          <Terminal className="w-8 h-8 text-indigo-500" />
          Neural REST API Engine
        </h2>
        <p className="text-gray-600 dark:text-gray-400 max-w-2xl mx-auto font-medium">
          Integrate the world-class Pattern AI intelligence directly into your own applications with our stateless, high-performance Java 21 Spring Boot endpoint.
        </p>
      </div>

      <div className="glass-card rounded-3xl border border-gray-200/80 dark:border-gray-800/80 overflow-hidden shadow-2xl">
        
        {/* Endpoint Bar */}
        <div className="p-4 sm:p-6 border-b border-gray-200/80 dark:border-gray-800/80 bg-white/40 dark:bg-gray-900/40 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
          <div className="flex items-center gap-3 w-full sm:w-auto">
            <span className="px-3 py-1 bg-emerald-500/20 text-emerald-700 dark:text-emerald-400 font-black rounded-lg text-sm uppercase tracking-wider">
              POST
            </span>
            <code className="text-gray-800 dark:text-gray-200 font-mono text-sm sm:text-base font-bold bg-gray-100 dark:bg-gray-800 px-3 py-1 rounded-lg">
              /api/v1/analyzer/analyze
            </code>
          </div>
          
          <button 
            onClick={() => handleCopy(endpoint, 'endpoint')}
            className="w-full sm:w-auto px-4 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-sm font-bold shadow-md shadow-indigo-500/20 flex items-center justify-center gap-2 transition-all"
          >
            {copiedSection === 'endpoint' ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
            {copiedSection === 'endpoint' ? 'Copied URL' : 'Copy Endpoint'}
          </button>
        </div>

        {/* Feature Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-4 border-b border-gray-200/80 dark:border-gray-800/80 bg-gray-50/50 dark:bg-[#09090B]/50">
          {[
            { icon: <Zap className="w-4 h-4 text-amber-500" />, label: 'Latency', val: '< 10ms' },
            { icon: <Globe className="w-4 h-4 text-blue-500" />, label: 'Protocol', val: 'HTTP/1.1' },
            { icon: <Server className="w-4 h-4 text-purple-500" />, label: 'Engine', val: 'Java 21' },
            { icon: <Database className="w-4 h-4 text-emerald-500" />, label: 'Retention', val: '0% State' },
          ].map((stat, i) => (
            <div key={i} className="p-4 border-r last:border-r-0 border-gray-200/80 dark:border-gray-800/80 flex flex-col items-center justify-center gap-2">
              {stat.icon}
              <span className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">{stat.label}</span>
              <span className="font-bold text-gray-900 dark:text-white text-sm">{stat.val}</span>
            </div>
          ))}
        </div>

        {/* Request / Response Tabs */}
        <div className="bg-[#1e1e1e] text-gray-300">
          <div className="flex border-b border-gray-800">
            <button 
              onClick={() => setActiveTab('request')}
              className={`px-6 py-3 text-sm font-bold transition-all border-b-2 ${activeTab === 'request' ? 'border-indigo-500 text-white bg-white/5' : 'border-transparent text-gray-500 hover:text-gray-300 hover:bg-white/5'}`}
            >
              Payload Request
            </button>
            <button 
              onClick={() => setActiveTab('response')}
              className={`px-6 py-3 text-sm font-bold transition-all border-b-2 ${activeTab === 'response' ? 'border-cyan-500 text-white bg-white/5' : 'border-transparent text-gray-500 hover:text-gray-300 hover:bg-white/5'}`}
            >
              JSON Response
            </button>
          </div>

          <div className="relative">
            <button
              onClick={() => handleCopy(activeTab === 'request' ? requestPayload : responsePayload, activeTab)}
              className="absolute top-4 right-4 p-2 rounded-lg bg-gray-800 hover:bg-gray-700 text-gray-400 hover:text-white transition-all z-10"
              title={`Copy ${activeTab} JSON`}
            >
              {copiedSection === activeTab ? <Check className="w-4 h-4 text-emerald-500" /> : <Copy className="w-4 h-4" />}
            </button>

            <AnimatePresence mode="wait">
              {activeTab === 'request' ? (
                <motion.div
                  key="req"
                  initial={{ opacity: 0, x: -10 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: 10 }}
                  className="p-6 overflow-x-auto"
                >
                  <pre className="font-mono text-sm leading-relaxed text-indigo-300">
                    <code>
{`curl -X POST https://api.yourdomain.com/v1/analyzer/analyze \\
  -H "Content-Type: application/json" \\
  -d '{
  "text": "Your document content here...\\nContact: jane@example.com, +1 555-0198"
}'`}
                    </code>
                  </pre>
                </motion.div>
              ) : (
                <motion.div
                  key="res"
                  initial={{ opacity: 0, x: 10 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -10 }}
                  className="p-6 overflow-x-auto"
                >
                  <pre className="font-mono text-sm leading-relaxed text-cyan-300">
                    <code>
{`// Status: 200 OK
${responsePayload}`}
                    </code>
                  </pre>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </motion.div>
  );
};
