import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { UploadCloud, FileText, Cpu, Search, FileEdit, CheckCircle2 } from 'lucide-react';

const PIPELINE_STEPS = [
  { id: 'uploading', label: 'Uploading Document', icon: UploadCloud, color: 'text-blue-500' },
  { id: 'extracting', label: 'Extracting Raw Text', icon: FileText, color: 'text-indigo-500' },
  { id: 'engine', label: 'Running Java 21 Engine', icon: Cpu, color: 'text-purple-500' },
  { id: 'detecting', label: 'Detecting 25+ Patterns', icon: Search, color: 'text-cyan-500' },
  { id: 'summary', label: 'Generating AI Summary', icon: FileEdit, color: 'text-amber-500' },
  { id: 'report', label: 'Building Final Report', icon: CheckCircle2, color: 'text-emerald-500' },
];

export const LoadingPipeline: React.FC = () => {
  const [activeStep, setActiveStep] = useState(0);

  useEffect(() => {
    // We mock a rapid sophisticated pipeline experience
    // Since our backend is sub-10ms, we artificially animate this for a premium feel over 1.5 seconds
    const interval = setInterval(() => {
      setActiveStep((prev) => {
        if (prev < PIPELINE_STEPS.length - 1) return prev + 1;
        clearInterval(interval);
        return prev;
      });
    }, 250); // 250ms per step = 1.5s total animation
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="w-full max-w-2xl mx-auto py-12 px-6">
      <div className="text-center mb-8">
        <h3 className="text-xl font-black text-gray-900 dark:text-white bg-clip-text text-transparent bg-gradient-to-r from-indigo-500 to-cyan-500 animate-pulse">
          AI Analysis in Progress...
        </h3>
        <p className="text-sm text-gray-500 mt-2">Processing payload through neural architectures.</p>
      </div>

      <div className="relative">
        {/* Background Track Line */}
        <div className="absolute left-6 top-6 bottom-6 w-0.5 bg-gray-200 dark:bg-gray-800" />
        
        {/* Active Progress Line */}
        <motion.div 
          className="absolute left-6 top-6 w-0.5 bg-gradient-to-b from-indigo-500 to-cyan-500"
          initial={{ height: 0 }}
          animate={{ height: `${(activeStep / (PIPELINE_STEPS.length - 1)) * 100}%` }}
          transition={{ duration: 0.3 }}
        />

        <div className="space-y-6 relative z-10">
          {PIPELINE_STEPS.map((step, idx) => {
            const Icon = step.icon;
            const isActive = idx === activeStep;
            const isCompleted = idx < activeStep;
            const isPending = idx > activeStep;

            return (
              <motion.div 
                key={step.id}
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: isPending ? 0.3 : 1, x: 0 }}
                className="flex items-center gap-6"
              >
                <div className={`w-12 h-12 rounded-2xl flex items-center justify-center border-2 transition-all duration-300 ${
                  isActive 
                    ? `bg-white dark:bg-gray-900 border-indigo-500 shadow-[0_0_15px_rgba(99,102,241,0.3)] scale-110` 
                    : isCompleted 
                      ? 'bg-emerald-500 border-emerald-500' 
                      : 'bg-gray-100 dark:bg-gray-800 border-transparent'
                }`}>
                  {isCompleted ? (
                    <CheckCircle2 className="w-5 h-5 text-white" />
                  ) : (
                    <Icon className={`w-5 h-5 ${isActive ? step.color : 'text-gray-400'}`} />
                  )}
                </div>

                <div className="flex-1">
                  <h4 className={`text-sm font-bold transition-colors ${
                    isActive ? 'text-gray-900 dark:text-white' : 
                    isCompleted ? 'text-gray-600 dark:text-gray-300' : 'text-gray-400'
                  }`}>
                    {step.label}
                  </h4>
                  {isActive && (
                    <motion.div 
                      initial={{ width: 0 }}
                      animate={{ width: "100%" }}
                      transition={{ duration: 0.25, ease: "linear" }}
                      className="h-1 bg-indigo-500/20 rounded-full mt-1.5 overflow-hidden"
                    >
                      <div className="h-full bg-indigo-500 w-full animate-pulse" />
                    </motion.div>
                  )}
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </div>
  );
};
