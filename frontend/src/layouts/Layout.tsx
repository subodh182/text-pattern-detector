import React from 'react';
import { Outlet, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Shield, Sun, Moon, Cpu, Sparkles, Terminal, ExternalLink, Zap } from 'lucide-react';
import { useTheme } from '../context/ThemeContext';

const Layout: React.FC = () => {
  const { theme, toggleTheme } = useTheme();

  return (
    <div className="min-h-screen bg-[#F8FAFC] dark:bg-[#09090B] text-[#0F172A] dark:text-[#F8FAFC] flex flex-col font-sans selection:bg-indigo-500 selection:text-white transition-colors duration-300 relative overflow-hidden">
      {/* Background Decorative Mesh Gradients */}
      <div className="absolute top-0 left-1/4 w-96 h-96 bg-indigo-500/15 dark:bg-indigo-600/10 rounded-full blur-3xl pointer-events-none -z-10 animate-blob" />
      <div className="absolute top-1/3 right-1/4 w-96 h-96 bg-cyan-500/15 dark:bg-cyan-500/10 rounded-full blur-3xl pointer-events-none -z-10 animate-blob animation-delay-2000" />
      <div className="absolute bottom-1/4 left-1/3 w-96 h-96 bg-emerald-500/15 dark:bg-emerald-500/10 rounded-full blur-3xl pointer-events-none -z-10 animate-blob animation-delay-4000" />

      {/* Top Notification Bar */}
      <div className="bg-gradient-to-r from-indigo-600 via-purple-600 to-cyan-500 text-white text-xs font-medium py-1.5 px-4 text-center flex items-center justify-center gap-2 shadow-sm">
        <Sparkles className="w-3.5 h-3.5 animate-pulse" />
        <span>v2.0 Released: Powered by 25+ Ultra-Fast Neural & Regex Pattern Detectors • Zero Latency • 100% Open Access</span>
      </div>

      {/* Navigation Bar */}
      <nav className="sticky top-0 z-50 w-full backdrop-blur-2xl bg-white/70 dark:bg-[#09090B]/70 border-b border-gray-200/80 dark:border-gray-800/80 transition-all">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-16 items-center">
            {/* Logo */}
            <Link to="/" className="flex items-center gap-3 group">
              <div className="relative">
                <div className="absolute -inset-1 bg-gradient-to-r from-indigo-500 to-cyan-500 rounded-xl blur opacity-40 group-hover:opacity-75 transition duration-500" />
                <div className="relative p-2.5 bg-gradient-to-br from-indigo-600 to-indigo-800 dark:from-indigo-500 dark:to-indigo-700 rounded-xl shadow-lg flex items-center justify-center border border-white/10">
                  <Shield className="w-5 h-5 text-white transform group-hover:scale-110 transition-transform duration-300" />
                </div>
              </div>
              <div className="flex flex-col">
                <span className="font-black text-lg tracking-tight bg-clip-text text-transparent bg-gradient-to-r from-indigo-600 via-purple-600 to-cyan-500 dark:from-indigo-400 dark:via-purple-400 dark:to-cyan-400">
                  Pattern AI
                </span>
                <span className="text-[10px] font-semibold uppercase tracking-wider text-gray-500 dark:text-gray-400 -mt-1 flex items-center gap-1">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                  Enterprise Engine
                </span>
              </div>
            </Link>

            {/* Navigation Links */}
            <div className="hidden md:flex items-center space-x-1">
              <span className="px-3 py-1.5 rounded-lg text-sm font-medium bg-indigo-50 text-indigo-600 dark:bg-indigo-950/50 dark:text-indigo-400 flex items-center gap-1.5 border border-indigo-200/50 dark:border-indigo-800/50 shadow-sm">
                <Terminal className="w-4 h-4" /> Live Console
              </span>
              <a 
                href="#detectors-showcase" 
                className="px-3 py-1.5 rounded-lg text-sm font-medium text-gray-600 dark:text-gray-300 hover:text-indigo-600 dark:hover:text-indigo-400 hover:bg-gray-100 dark:hover:bg-gray-800/50 transition-all"
              >
                25+ Detectors
              </a>
              <a 
                href="#api-specs" 
                className="px-3 py-1.5 rounded-lg text-sm font-medium text-gray-600 dark:text-gray-300 hover:text-indigo-600 dark:hover:text-indigo-400 hover:bg-gray-100 dark:hover:bg-gray-800/50 transition-all flex items-center gap-1"
              >
                API Docs <ExternalLink className="w-3 h-3 opacity-60" />
              </a>
            </div>

            {/* Right Action Icons & Theme Toggle */}
            <div className="flex items-center space-x-3">
              <div className="hidden sm:flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-200 dark:border-emerald-800/60 text-emerald-600 dark:text-emerald-400 text-xs font-semibold">
                <Zap className="w-3.5 h-3.5 animate-bounce text-emerald-500" />
                <span>Engine 100% Online</span>
              </div>

              <a
                href="https://github.com"
                target="_blank"
                rel="noopener noreferrer"
                className="p-2 rounded-xl bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-700 transition-colors border border-gray-200 dark:border-gray-700 flex items-center justify-center"
                title="GitHub Repository"
              >
                <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24" aria-hidden="true">
                  <path fillRule="evenodd" clipRule="evenodd" d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" />
                </svg>
              </a>

              <motion.button
                onClick={toggleTheme}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="p-2 rounded-xl bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-700 transition-colors border border-gray-200 dark:border-gray-700 relative overflow-hidden"
                aria-label="Toggle Theme"
              >
                <motion.div
                  initial={false}
                  animate={{ rotate: theme === 'dark' ? 360 : 0 }}
                  transition={{ duration: 0.5, type: 'spring' }}
                >
                  {theme === 'dark' ? (
                    <Sun className="w-4 h-4 text-amber-400" />
                  ) : (
                    <Moon className="w-4 h-4 text-indigo-600" />
                  )}
                </motion.div>
              </motion.button>
            </div>
          </div>
        </div>
      </nav>

      {/* Main Content Area */}
      <main className="flex-1 max-w-7xl w-full mx-auto p-4 sm:p-6 lg:p-8 relative z-10">
        <Outlet />
      </main>

      {/* World-Class Footer */}
      <footer className="border-t border-gray-200 dark:border-gray-800/80 bg-white/50 dark:bg-[#09090B]/50 backdrop-blur-xl py-12 mt-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
            <div className="space-y-3 md:col-span-2">
              <div className="flex items-center gap-2">
                <div className="p-2 bg-indigo-600 rounded-lg text-white">
                  <Cpu className="w-5 h-5" />
                </div>
                <span className="font-bold text-lg">Pattern AI Intelligence</span>
              </div>
              <p className="text-sm text-gray-500 dark:text-gray-400 max-w-md leading-relaxed">
                A production-ready, open-access SaaS platform built with React 19, Vite, Tailwind CSS v4, and Java 21 Spring Boot. Delivering sub-10ms regex and pattern recognition without requiring user logins or storing private data.
              </p>
              <div className="flex flex-wrap gap-2 pt-1">
                <span className="text-xs font-semibold px-2.5 py-1 bg-gray-100 dark:bg-gray-800 rounded-md text-gray-600 dark:text-gray-300 border border-gray-200 dark:border-gray-700">100% Stateless</span>
                <span className="text-xs font-semibold px-2.5 py-1 bg-gray-100 dark:bg-gray-800 rounded-md text-gray-600 dark:text-gray-300 border border-gray-200 dark:border-gray-700">No Auth Required</span>
                <span className="text-xs font-semibold px-2.5 py-1 bg-gray-100 dark:bg-gray-800 rounded-md text-gray-600 dark:text-gray-300 border border-gray-200 dark:border-gray-700">Zero Data Storage</span>
              </div>
            </div>

            <div>
              <h4 className="font-semibold text-sm uppercase tracking-wider text-gray-900 dark:text-white mb-4">Supported Patterns</h4>
              <ul className="space-y-2 text-sm text-gray-500 dark:text-gray-400 font-medium">
                <li className="hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors">Emails & Contact Info</li>
                <li className="hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors">URLs & IP (v4/v6)</li>
                <li className="hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors">Financial (Cards, PAN, GST)</li>
                <li className="hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors">Aadhaar & Passports</li>
                <li className="hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors">Dev & Code Keywords</li>
              </ul>
            </div>

            <div>
              <h4 className="font-semibold text-sm uppercase tracking-wider text-gray-900 dark:text-white mb-4">Architecture Specs</h4>
              <ul className="space-y-2 text-sm text-gray-500 dark:text-gray-400 font-medium">
                <li className="flex items-center gap-2"><span className="w-2 h-2 rounded-full bg-indigo-500" /> React 19 + TypeScript</li>
                <li className="flex items-center gap-2"><span className="w-2 h-2 rounded-full bg-cyan-500" /> Tailwind CSS v4 Engine</li>
                <li className="flex items-center gap-2"><span className="w-2 h-2 rounded-full bg-emerald-500" /> Java 21 + Spring Boot 3.4</li>
                <li className="flex items-center gap-2"><span className="w-2 h-2 rounded-full bg-purple-500" /> Framer Motion 3D UI</li>
                <li className="flex items-center gap-2"><span className="w-2 h-2 rounded-full bg-amber-500" /> Vercel / Cloud Ready</li>
              </ul>
            </div>
          </div>

          <div className="pt-8 border-t border-gray-200 dark:border-gray-800/80 flex flex-col sm:flex-row justify-between items-center gap-4 text-xs text-gray-500 dark:text-gray-400 font-medium">
            <div>
              &copy; {new Date().getFullYear()} Text Pattern Detector. Crafted for Senior Full Stack Portfolio Showcase.
            </div>
            <div className="flex space-x-6">
              <a href="#api-specs" className="hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors">REST API Spec</a>
              <a href="#detectors-showcase" className="hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors">Regex Library</a>
              <a href="#privacy" className="hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors">Privacy Policy (Stateless)</a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Layout;
