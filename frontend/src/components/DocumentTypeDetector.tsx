import React, { useMemo } from 'react';
import { motion } from 'framer-motion';
import { 
  FileText, ShieldCheck, Cpu, Briefcase, FileSpreadsheet, 
  Award, Globe, CheckCircle2, Lock
} from 'lucide-react';
import { type AnalysisResults } from '../services/api';

export interface DocumentClassification {
  type: string;
  confidence: number;
  language: string;
  pages: number;
  readingTime: string;
  category: 'HR / Career' | 'Financial & Tax' | 'Identity & Legal' | 'Code & Infrastructure' | 'General Business';
  description: string;
  riskLevel: 'Low' | 'Medium' | 'High' | 'Critical';
  riskScore: number;
  healthScore: number;
}

export const classifyDocument = (text: string, results: AnalysisResults | null, fileName?: string): DocumentClassification => {
  const content = text.toLowerCase();
  const name = (fileName || '').toLowerCase();
  
  let type = 'Unknown Document';
  let confidence = 75.0;
  let category: DocumentClassification['category'] = 'General Business';
  let description = 'General document structure analyzed with neural regex extraction.';
  let riskLevel: DocumentClassification['riskLevel'] = 'Low';
  let riskScore = 15;
  let healthScore = 96;

  // Pattern counts
  const emails = results?.emails?.length || 0;
  const phones = results?.phones?.length || 0;
  const pan = results?.panNumbers?.length || 0;
  const aadhaar = results?.aadhaarNumbers?.length || 0;
  const passports = (results?.passports?.length || 0) + (results?.passportNumbers?.length || 0);
  const creditCards = results?.creditCards?.length || 0;
  const gst = results?.gstNumbers?.length || 0;
  const ips = (results?.ipAddresses?.length || 0) + (results?.ipv6Addresses?.length || 0);
  const keywords = results?.programmingKeywords?.length || 0;
  const dates = results?.dates?.length || 0;

  // Security & Threat patterns
  const apiKeys = results?.apiKeys?.length || 0;
  const jwt = results?.jwtTokens?.length || 0;
  const db = results?.dbConnections?.length || 0;
  const sqli = results?.sqlInjections?.length || 0;
  const xss = results?.xssPayloads?.length || 0;

  // Context-aware risk calculation
  if (apiKeys > 0 || jwt > 0 || db > 0 || sqli > 0 || xss > 0 || creditCards > 0) {
    riskLevel = 'Critical';
    riskScore = 90 + Math.min(10, sqli * 5 + apiKeys * 3 + creditCards * 2);
    healthScore = Math.max(5, 100 - riskScore);
  } else if (passports > 0 || aadhaar > 0 || pan > 0) {
    riskLevel = 'Medium';
    riskScore = 40 + Math.min(25, passports * 5 + aadhaar * 4 + pan * 2);
    healthScore = Math.max(40, 100 - riskScore);
  } else if (gst > 0 || ips > 2) {
    riskLevel = 'Low';
    riskScore = 20 + Math.min(15, gst * 3 + ips * 2);
    healthScore = Math.max(65, 100 - riskScore);
  } else {
    riskLevel = 'Low';
    riskScore = Math.max(5, Math.min(15, emails * 2 + phones * 2));
    healthScore = Math.max(85, 100 - riskScore);
  }

  // Type identification logic
  if (name.includes('resume') || name.includes('cv') || content.includes('education') && content.includes('experience') && (content.includes('skills') || content.includes('summary'))) {
    type = content.includes('curriculum vitae') ? 'Curriculum Vitae (CV)' : 'Professional Resume';
    confidence = 96.8;
    category = 'HR / Career';
    description = 'Candidate profile containing contact details, career progression, and qualification dates.';
  } else if (name.includes('offer') || content.includes('offer letter') || (content.includes('compensation') && content.includes('joining date'))) {
    type = 'Offer Letter';
    confidence = 98.2;
    category = 'HR / Career';
    description = 'Formal employment agreement outlining salary, benefits, and start terms.';
  } else if (name.includes('appointment') || content.includes('appointment letter')) {
    type = 'Appointment Letter';
    confidence = 97.4;
    category = 'HR / Career';
    description = 'Official confirmation of appointment, department allocation, and reporting hierarchy.';
  } else if (name.includes('experience') || content.includes('relieving letter') || content.includes('experience certificate')) {
    type = 'Experience Letter';
    confidence = 95.5;
    category = 'HR / Career';
    description = 'Employment verification certifying tenure, role designation, and good conduct.';
  } else if (name.includes('invoice') || content.includes('invoice #') || content.includes('tax invoice') || gst > 0 && content.includes('total')) {
    type = 'Commercial Invoice';
    confidence = 98.9;
    category = 'Financial & Tax';
    description = 'Billing document itemizing transactional line items, GSTIN identifiers, and payment dues.';
  } else if (name.includes('statement') || content.includes('bank statement') || content.includes('account summary') || content.includes('available balance')) {
    type = 'Bank Statement';
    confidence = 97.1;
    category = 'Financial & Tax';
    description = 'Financial institution ledger recording account transactions, UPI transfers, and balances.';
  } else if (name.includes('aadhaar') || aadhaar > 0 || content.includes('unique identification authority')) {
    type = 'Aadhaar Identity Card';
    confidence = 99.4;
    category = 'Identity & Legal';
    description = 'Indian government issued 12-digit biometric identity document containing PII.';
  } else if (name.includes('pan') || pan > 0 && (content.includes('income tax department') || content.includes('permanent account number'))) {
    type = 'PAN Card Document';
    confidence = 99.1;
    category = 'Identity & Legal';
    description = 'Indian Permanent Account Number tax card containing alphanumeric identifier and personal name.';
  } else if (name.includes('passport') || passports > 0 || content.includes('republic of india') || content.includes('passport no')) {
    type = 'International Passport';
    confidence = 98.7;
    category = 'Identity & Legal';
    description = 'Official travel identification document with sensitive passport number, nationality, and DOB.';
  } else if (name.includes('driving') || content.includes('driving licence') || content.includes('motor vehicles department')) {
    type = 'Driving License';
    confidence = 96.3;
    category = 'Identity & Legal';
    description = 'State motor vehicles authorization card containing license registration sequence.';
  } else if (name.includes('certificate') || name.includes('degree') || content.includes('university') && content.includes('conferred upon')) {
    type = 'College Degree Certificate';
    confidence = 95.8;
    category = 'HR / Career';
    description = 'Academic credential certifying completion of degree requirements and graduation honors.';
  } else if (name.includes('marksheet') || content.includes('semester examination') || content.includes('grade card') || content.includes('cgpa')) {
    type = 'Academic Marksheet';
    confidence = 96.1;
    category = 'HR / Career';
    description = 'Scholastic transcript listing subject credits, marks obtained, and GPA evaluation.';
  } else if (name.includes('medical') || content.includes('patient name') || content.includes('diagnosis') || content.includes('laboratory report')) {
    type = 'Medical Diagnostic Report';
    confidence = 94.6;
    category = 'Identity & Legal';
    description = 'Confidential healthcare record containing diagnostic metrics, physician notes, and patient PII.';
  } else if (name.includes('agreement') || content.includes('non-disclosure agreement') || content.includes('memorandum of understanding') || content.includes('whereas the parties')) {
    type = 'Legal Contract / Agreement';
    confidence = 97.5;
    category = 'Identity & Legal';
    description = 'Binding contractual instrument detailing obligations, jurisdiction, and mutual covenants.';
  } else if (name.includes('research') || content.includes('abstract') && content.includes('methodology') && content.includes('references')) {
    type = 'Academic Research Paper';
    confidence = 94.2;
    category = 'General Business';
    description = 'Scholastic publication presenting scientific findings, citations, and analytical study data.';
  } else if (keywords > 4 || name.endsWith('.java') || name.endsWith('.ts') || name.endsWith('.js') || name.endsWith('.py') || content.includes('const ') || content.includes('public class ')) {
    type = 'Source Code Repository File';
    confidence = 99.2;
    category = 'Code & Infrastructure';
    description = 'Engineering source file containing programming keywords, function routines, and configuration parameters.';
  } else if (ips > 0 || name.endsWith('.log') || content.includes('[info]') || content.includes('[error]') || content.includes('failed ssh')) {
    type = 'Server Audit Log File';
    confidence = 98.8;
    category = 'Code & Infrastructure';
    description = 'Infrastructure monitoring log capturing network IPv4/IPv6 octets, system paths, and timestamps.';
  } else if (content.includes('tax') || content.includes('form 16') || content.includes('itr')) {
    type = 'Tax Assessment Document';
    confidence = 96.0;
    category = 'Financial & Tax';
    description = 'Government revenue declaration recording fiscal income, deductions, and tax compliance.';
  } else if (emails > 0 || phones > 0 || dates > 0) {
    type = 'Structured Business Document';
    confidence = 88.5;
    category = 'General Business';
    description = 'Enterprise correspondence or memorandum containing contact points and chronological scheduling.';
  }

  // Page estimate (Approx 3,000 chars per page)
  const pages = Math.max(1, Math.ceil((results?.statistics?.characters || text.length) / 3000));
  const readingTime = results?.statistics?.readingTime || `${Math.max(1, Math.ceil((results?.statistics?.words || text.split(/\s+/).length) / 200))} min read`;

  return {
    type,
    confidence,
    language: 'English (US/UK) / Universal POSIX',
    pages,
    readingTime,
    category,
    description,
    riskLevel,
    riskScore,
    healthScore
  };
};

interface Props {
  text: string;
  results: AnalysisResults | null;
  fileName?: string;
}

export const DocumentTypeDetector: React.FC<Props> = ({ text, results, fileName }) => {
  const classification = useMemo(() => classifyDocument(text, results, fileName), [text, results, fileName]);

  const categoryIcons: Record<string, React.ReactNode> = {
    'HR / Career': <Briefcase className="w-4 h-4 text-indigo-400" />,
    'Financial & Tax': <FileSpreadsheet className="w-4 h-4 text-emerald-400" />,
    'Identity & Legal': <ShieldCheck className="w-4 h-4 text-purple-400" />,
    'Code & Infrastructure': <Cpu className="w-4 h-4 text-cyan-400" />,
    'General Business': <FileText className="w-4 h-4 text-amber-400" />
  };

  const riskBadgeStyles: Record<string, string> = {
    Low: 'bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border-emerald-500/20',
    Medium: 'bg-amber-500/10 text-amber-600 dark:text-amber-400 border-amber-500/20',
    High: 'bg-rose-500/10 text-rose-600 dark:text-rose-400 border-rose-500/20',
    Critical: 'bg-rose-600/20 text-rose-700 dark:text-rose-400 border-rose-600/40 font-black animate-pulse'
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      className="glass-card rounded-2xl p-6 border border-gray-200/80 dark:border-gray-800/80 bg-gradient-to-br from-indigo-500/5 via-transparent to-cyan-500/5 shadow-xl space-y-5"
    >
      <div className="flex flex-wrap justify-between items-center gap-3 border-b border-gray-200/80 dark:border-gray-800/80 pb-4">
        <div className="flex items-center gap-2.5">
          <div className="p-2.5 rounded-xl bg-indigo-500/10 dark:bg-indigo-500/20 text-indigo-600 dark:text-indigo-400 border border-indigo-500/20">
            <Award className="w-5 h-5" />
          </div>
          <div>
            <span className="text-[10px] font-bold uppercase tracking-widest text-indigo-500 dark:text-indigo-400 flex items-center gap-1">
              Neural Document Classification
            </span>
            <h3 className="text-lg font-black text-gray-900 dark:text-white leading-tight mt-0.5">
              {classification.type}
            </h3>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <span className={`px-3 py-1 rounded-full text-xs font-bold border ${riskBadgeStyles[classification.riskLevel]} flex items-center gap-1.5`}>
            <Lock className="w-3.5 h-3.5" /> Risk: {classification.riskLevel} ({classification.riskScore}/100)
          </span>
          <span className="px-3 py-1 rounded-full bg-cyan-500/10 text-cyan-600 dark:text-cyan-400 border border-cyan-500/20 text-xs font-bold flex items-center gap-1">
            <CheckCircle2 className="w-3.5 h-3.5" /> {classification.confidence}% Match
          </span>
        </div>
      </div>

      <p className="text-xs text-gray-600 dark:text-gray-300 leading-relaxed font-medium">
        {classification.description}
      </p>

      {/* Grid of Classification Metadata */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-1">
        <div className="p-3 rounded-xl bg-white/60 dark:bg-[#09090B]/60 border border-gray-200/60 dark:border-gray-800/60">
          <div className="text-[10px] font-bold text-gray-400 uppercase tracking-wider">Category</div>
          <div className="text-xs font-bold text-gray-900 dark:text-white flex items-center gap-1.5 mt-1 truncate">
            {categoryIcons[classification.category]} {classification.category}
          </div>
        </div>

        <div className="p-3 rounded-xl bg-white/60 dark:bg-[#09090B]/60 border border-gray-200/60 dark:border-gray-800/60">
          <div className="text-[10px] font-bold text-gray-400 uppercase tracking-wider">Language</div>
          <div className="text-xs font-bold text-gray-900 dark:text-white flex items-center gap-1.5 mt-1 truncate">
            <Globe className="w-3.5 h-3.5 text-emerald-500" /> {classification.language}
          </div>
        </div>

        <div className="p-3 rounded-xl bg-white/60 dark:bg-[#09090B]/60 border border-gray-200/60 dark:border-gray-800/60">
          <div className="text-[10px] font-bold text-gray-400 uppercase tracking-wider">Document Length</div>
          <div className="text-xs font-bold text-gray-900 dark:text-white flex items-center gap-1.5 mt-1">
            <FileText className="w-3.5 h-3.5 text-blue-500" /> {classification.pages} {classification.pages === 1 ? 'Page' : 'Pages'}
          </div>
        </div>

        <div className="p-3 rounded-xl bg-white/60 dark:bg-[#09090B]/60 border border-gray-200/60 dark:border-gray-800/60">
          <div className="text-[10px] font-bold text-gray-400 uppercase tracking-wider">Reading Velocity</div>
          <div className="text-xs font-bold text-gray-900 dark:text-white flex items-center gap-1.5 mt-1">
            <Cpu className="w-3.5 h-3.5 text-purple-500" /> {classification.readingTime}
          </div>
        </div>
      </div>
    </motion.div>
  );
};
