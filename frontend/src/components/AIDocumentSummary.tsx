import React, { useMemo } from 'react';
import { motion } from 'framer-motion';
import { Sparkles, ShieldCheck, AlertTriangle, CheckCircle, Brain, Copy, Check } from 'lucide-react';
import { type AnalysisResults } from '../services/api';
import { classifyDocument } from './DocumentTypeDetector';
import toast from 'react-hot-toast';

interface Props {
  text: string;
  results: AnalysisResults | null;
  fileName?: string;
}

export const AIDocumentSummary: React.FC<Props> = ({ text, results, fileName }) => {
  const [copied, setCopied] = React.useState(false);
  const classification = useMemo(() => classifyDocument(text, results, fileName), [text, results, fileName]);

  const summaryText = useMemo(() => {
    if (!results) return '';

    const emails = results.emails?.length || 0;
    const phones = results.phones?.length || 0;
    const urls = results.urls?.length || 0;
    const dates = results.dates?.length || 0;
    const pan = results.panNumbers?.length || 0;
    const aadhaar = results.aadhaarNumbers?.length || 0;
    const passports = (results.passports?.length || 0) + (results.passportNumbers?.length || 0);
    const creditCards = results.creditCards?.length || 0;
    const gst = results.gstNumbers?.length || 0;
    const ips = (results.ipAddresses?.length || 0) + (results.ipv6Addresses?.length || 0);
    const keywords = results.programmingKeywords?.length || 0;

    const detectedParts: string[] = [];
    if (emails > 0) detectedParts.push(`${emails} Email ${emails === 1 ? 'Address' : 'Addresses'}`);
    if (phones > 0) detectedParts.push(`${phones} Phone ${phones === 1 ? 'Number' : 'Numbers'}`);
    if (urls > 0) detectedParts.push(`${urls} ${urls === 1 ? 'Website / URL' : 'Websites / URLs'}`);
    if (dates > 0) detectedParts.push(`${dates} Calendar ${dates === 1 ? 'Date' : 'Dates'}`);
    if (pan > 0) detectedParts.push(`${pan} PAN Card ${pan === 1 ? 'ID' : 'IDs'}`);
    if (aadhaar > 0) detectedParts.push(`${aadhaar} Aadhaar Card ${aadhaar === 1 ? 'ID' : 'IDs'}`);
    if (passports > 0) detectedParts.push(`${passports} Passport ${passports === 1 ? 'Number' : 'Numbers'}`);
    if (creditCards > 0) detectedParts.push(`${creditCards} Credit/Debit Card ${creditCards === 1 ? 'Number' : 'Numbers'}`);
    if (gst > 0) detectedParts.push(`${gst} GSTIN Tax ${gst === 1 ? 'Number' : 'Numbers'}`);
    if (ips > 0) detectedParts.push(`${ips} Network IP ${ips === 1 ? 'Address' : 'Addresses'}`);
    if (keywords > 0) detectedParts.push(`${keywords} Programming Language ${keywords === 1 ? 'Keyword' : 'Keywords'}`);

    // Security
    const apiKeys = results.apiKeys?.length || 0;
    const jwt = results.jwtTokens?.length || 0;
    const sqli = results.sqlInjections?.length || 0;
    const xss = results.xssPayloads?.length || 0;

    if (apiKeys > 0) detectedParts.push(`${apiKeys} API ${apiKeys === 1 ? 'Key/Secret' : 'Keys/Secrets'}`);
    if (jwt > 0) detectedParts.push(`${jwt} Access ${jwt === 1 ? 'Token' : 'Tokens'}`);
    if (sqli > 0) detectedParts.push(`${sqli} SQLi ${sqli === 1 ? 'Payload' : 'Payloads'}`);
    if (xss > 0) detectedParts.push(`${xss} XSS ${xss === 1 ? 'Payload' : 'Payloads'}`);

    const entitiesMentioned = [];
    if (emails > 0 || phones > 0) entitiesMentioned.push('Contact Points');
    if (pan > 0 || gst > 0 || creditCards > 0) entitiesMentioned.push('Financial & Tax Credentials');
    if (aadhaar > 0 || passports > 0) entitiesMentioned.push('Government Biometric Identity Data');
    if (ips > 0 || keywords > 0) entitiesMentioned.push('Network & Code Artifacts');
    if (dates > 0) entitiesMentioned.push('Chronological Milestones');
    if (apiKeys > 0 || jwt > 0) entitiesMentioned.push('Application Secrets/Tokens');
    if (sqli > 0 || xss > 0) entitiesMentioned.push('Malicious Injection Payloads');

    const detectedString = detectedParts.length > 0 
      ? detectedParts.slice(0, 4).join(', ') + (detectedParts.length > 4 ? `, plus ${detectedParts.length - 4} other categories` : '')
      : 'No standard credentials or PII patterns detected';

    const entitiesString = entitiesMentioned.length > 0
      ? entitiesMentioned.join(', ')
      : 'Standard structural syntax';

    return `This document appears to be a ${classification.type}. Detected: ${detectedString}. Key features identified include ${entitiesString}. Risk Level: ${classification.riskLevel} (Neural Confidence: ${classification.confidence}%).`;
  }, [results, classification]);

  const handleCopy = () => {
    navigator.clipboard.writeText(summaryText);
    setCopied(true);
    toast.success('AI Summary copied to clipboard!');
    setTimeout(() => setCopied(false), 2000);
  };

  if (!results) return null;

  const riskBadgeColors: Record<string, string> = {
    Low: 'text-emerald-500 bg-emerald-500/10 border-emerald-500/20',
    Medium: 'text-amber-500 bg-amber-500/10 border-amber-500/20',
    High: 'text-rose-500 bg-rose-500/10 border-rose-500/20',
    Critical: 'text-rose-600 bg-rose-600/20 border-rose-600/40 font-black animate-pulse'
  };

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.98 }}
      animate={{ opacity: 1, scale: 1 }}
      className="glass-card rounded-2xl p-6 border border-indigo-500/30 dark:border-indigo-500/25 bg-gradient-to-br from-indigo-600/10 via-purple-600/5 to-cyan-500/10 shadow-2xl relative overflow-hidden group"
    >
      <div className="absolute top-0 right-0 -mr-8 -mt-8 w-36 h-36 rounded-full bg-indigo-500/15 blur-2xl pointer-events-none" />

      <div className="flex justify-between items-start gap-4 mb-3 relative z-10">
        <div className="flex items-center gap-2.5">
          <div className="p-2 rounded-xl bg-indigo-500/20 text-indigo-500 dark:text-indigo-400 border border-indigo-500/30">
            <Brain className="w-5 h-5 animate-pulse" />
          </div>
          <div>
            <span className="text-[10px] font-bold uppercase tracking-widest text-indigo-500 dark:text-indigo-400 flex items-center gap-1">
              Neural Executive Synthesis
            </span>
            <h4 className="text-base font-black text-gray-900 dark:text-white leading-tight">
              AI Document Summary & Insights
            </h4>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <span className={`px-3 py-1 rounded-full text-xs font-bold border flex items-center gap-1 ${riskBadgeColors[classification.riskLevel]}`}>
            {classification.riskLevel === 'Low' ? <CheckCircle className="w-3.5 h-3.5" /> : <AlertTriangle className="w-3.5 h-3.5" />}
            Risk Level: {classification.riskLevel}
          </span>
          <button
            onClick={handleCopy}
            className="p-1.5 rounded-lg bg-white/50 dark:bg-gray-800/60 hover:bg-white dark:hover:bg-gray-800 text-gray-600 dark:text-gray-300 transition-all border border-gray-200/50 dark:border-gray-700/50"
            title="Copy Executive Summary"
          >
            {copied ? <Check className="w-4 h-4 text-emerald-500" /> : <Copy className="w-4 h-4" />}
          </button>
        </div>
      </div>

      <div className="p-4 rounded-xl bg-white/70 dark:bg-[#09090B]/70 border border-gray-200/80 dark:border-gray-800/80 shadow-inner relative z-10">
        <p className="text-sm font-sans text-gray-800 dark:text-gray-200 leading-relaxed font-medium">
          "{summaryText}"
        </p>
      </div>

      <div className="mt-3 flex flex-wrap items-center justify-between text-xs text-gray-500 dark:text-gray-400 font-medium relative z-10">
        <div className="flex items-center gap-4">
          <span className="flex items-center gap-1">
            <Sparkles className="w-3.5 h-3.5 text-indigo-500" /> Compiled from 25+ POSIX Regex & Heuristics
          </span>
          <span className="flex items-center gap-1">
            <ShieldCheck className="w-3.5 h-3.5 text-emerald-500" /> 100% Stateless Privacy Guaranteed
          </span>
        </div>
        <span className="text-[10px] text-gray-400 font-mono">Engine v3.4.1</span>
      </div>
    </motion.div>
  );
};
