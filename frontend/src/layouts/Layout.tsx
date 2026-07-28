import React from 'react';
import { Outlet, Link } from 'react-router-dom';
import { Sparkles, Sun, Moon, Globe, Hash, Monitor, Terminal, BookOpen, ShieldCheck } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { useTheme } from '../context/ThemeContext';

const Layout: React.FC = () => {
  const { theme, toggleTheme } = useTheme();

  return (
    <div className="min-h-screen flex flex-col bg-gray-50 dark:bg-[#09090B] text-gray-900 dark:text-gray-100 font-sans transition-colors duration-500 overflow-x-hidden selection:bg-indigo-500/30 selection:text-indigo-900 dark:selection:text-indigo-100">
      
      {/* Dynamic Background Effects */}
      <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden">
        <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] rounded-full bg-indigo-500/10 dark:bg-indigo-500/5 blur-[120px] animate-blob mix-blend-multiply dark:mix-blend-screen" />
        <div className="absolute top-[20%] right-[-10%] w-[40%] h-[40%] rounded-full bg-cyan-500/10 dark:bg-cyan-500/5 blur-[120px] animate-blob animation-delay-2000 mix-blend-multiply dark:mix-blend-screen" />
        <div className="absolute bottom-[-20%] left-[20%] w-[50%] h-[50%] rounded-full bg-purple-500/10 dark:bg-purple-500/5 blur-[120px] animate-blob animation-delay-4000 mix-blend-multiply dark:mix-blend-screen" />
        
        {/* Subtle Grid Pattern overlay */}
        <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+CjxnIGZpbGw9Im5vbmUiIGZpbGwtcnVsZT0iZXZlbm9kZCI+CjxwYXRoIGQ9Ik02MCAwaS02MFY2MGg2MFYweiIgZmlsbD0ibm9uZSIvPgo8cGF0aCBkPSJNNTkuNSAwaC0uNXY2MGguNVYweiIgZmlsbD0iI2QxZDVkYiIgZmlsbC1vcGFjaXR5PSIwLjEiLz4KPHBhdGggZD0iTTAgNTkuNXYuNWg2MHYtLjVIMHoiIGZpbGw9IiNkMWQ1ZGIiIGZpbGwtb3BhY2l0eT0iMC4xIi8+CjwvZz4KPC9zdmc+')] [mask-image:linear-gradient(to_bottom,white,transparent)] dark:[mask-image:linear-gradient(to_bottom,white,transparent)] opacity-20 dark:opacity-10" />
      </div>

      {/* Premium Navbar */}
      <header className="sticky top-0 z-50 w-full backdrop-blur-2xl bg-white/60 dark:bg-[#09090B]/60 border-b border-gray-200/80 dark:border-gray-800/80 transition-all duration-300">
        <div className="max-w-[1600px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-20">
            {/* Brand Logo */}
            <Link to="/" className="flex items-center gap-3 group relative">
              <div className="absolute -inset-2 bg-gradient-to-r from-indigo-500 to-cyan-500 rounded-lg blur-lg opacity-0 group-hover:opacity-30 transition-opacity duration-500" />
              <div className="p-2.5 rounded-xl bg-gradient-to-br from-indigo-600 to-cyan-500 text-white shadow-lg shadow-indigo-500/25 relative">
                <Sparkles className="w-5 h-5" />
              </div>
              <span className="font-black text-xl tracking-tight bg-clip-text text-transparent bg-gradient-to-r from-gray-900 to-gray-600 dark:from-white dark:to-gray-400">
                Pattern AI <span className="font-medium opacity-60">Intelligence</span>
              </span>
            </Link>

            {/* Right Actions */}
            <div className="flex items-center gap-4 sm:gap-6">
              
              <div className="hidden md:flex items-center gap-6 text-sm font-bold text-gray-500 dark:text-gray-400">
                <a href="#api-specs" className="hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors">API Docs</a>
                <a href="https://github.com" target="_blank" rel="noopener noreferrer" className="hover:text-gray-900 dark:hover:text-white transition-colors">GitHub</a>
              </div>

              <div className="h-6 w-px bg-gray-300 dark:bg-gray-700 hidden sm:block" />

              {/* Advanced Theme Toggle */}
              <button
                onClick={toggleTheme}
                className="relative p-2.5 rounded-xl bg-gray-100 dark:bg-gray-800 text-gray-600 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-700 transition-all overflow-hidden border border-gray-200/50 dark:border-gray-700/50 shadow-sm"
                aria-label="Toggle theme"
              >
                <AnimatePresence mode="wait" initial={false}>
                  <motion.div
                    key={theme}
                    initial={{ y: -30, opacity: 0, rotate: -90 }}
                    animate={{ y: 0, opacity: 1, rotate: 0 }}
                    exit={{ y: 30, opacity: 0, rotate: 90 }}
                    transition={{ duration: 0.3, type: "spring", stiffness: 300, damping: 20 }}
                  >
                    {theme === 'light' ? <Moon className="w-4 h-4" /> : <Sun className="w-4 h-4 text-amber-400" />}
                  </motion.div>
                </AnimatePresence>
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Main App Content */}
      <main className="flex-1 w-full relative z-10">
        <Outlet />
      </main>

      {/* World-Class Enterprise Footer */}
      <footer className="relative z-10 border-t border-gray-200/80 dark:border-gray-800/80 bg-white/30 dark:bg-[#09090B]/30 backdrop-blur-xl mt-auto pt-16 pb-8">
        <div className="max-w-[1600px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
            
            {/* Brand Column */}
            <div className="space-y-4 lg:col-span-1">
              <Link to="/" className="flex items-center gap-2.5">
                <div className="p-2 rounded-lg bg-indigo-600 text-white">
                  <Sparkles className="w-4 h-4" />
                </div>
                <span className="font-black text-lg text-gray-900 dark:text-white">Pattern AI</span>
              </Link>
              <p className="text-sm text-gray-500 dark:text-gray-400 leading-relaxed font-medium pr-4">
                The enterprise-grade AI Document Intelligence Platform. Analyze payloads instantly with zero database retention and world-class accuracy.
              </p>
              <div className="flex items-center gap-3 pt-2">
                <a href="#" className="p-2 rounded-lg bg-gray-100 dark:bg-gray-800 text-gray-500 hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors">
                  <Globe className="w-4 h-4" />
                </a>
                <a href="#" className="p-2 rounded-lg bg-gray-100 dark:bg-gray-800 text-gray-500 hover:text-cyan-500 transition-colors">
                  <Hash className="w-4 h-4" />
                </a>
                <a href="#" className="p-2 rounded-lg bg-gray-100 dark:bg-gray-800 text-gray-500 hover:text-blue-600 transition-colors">
                  <Monitor className="w-4 h-4" />
                </a>
              </div>
            </div>

            {/* Product Links */}
            <div>
              <h4 className="font-bold text-gray-900 dark:text-white uppercase tracking-wider text-xs mb-5 flex items-center gap-2">
                <Terminal className="w-4 h-4 text-indigo-500" /> Developers
              </h4>
              <ul className="space-y-3 text-sm font-medium text-gray-500 dark:text-gray-400">
                <li><a href="#api-specs" className="hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors">REST API Documentation</a></li>
                <li><a href="#" className="hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors">Regex Library & Rules</a></li>
                <li><a href="#" className="hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors">System Architecture</a></li>
                <li><a href="#" className="hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors flex items-center gap-2">GitHub Repository <span className="px-1.5 py-0.5 rounded text-[9px] bg-indigo-500/10 text-indigo-500 border border-indigo-500/20">v3.4</span></a></li>
              </ul>
            </div>

            {/* Resources Links */}
            <div>
              <h4 className="font-bold text-gray-900 dark:text-white uppercase tracking-wider text-xs mb-5 flex items-center gap-2">
                <BookOpen className="w-4 h-4 text-emerald-500" /> Resources
              </h4>
              <ul className="space-y-3 text-sm font-medium text-gray-500 dark:text-gray-400">
                <li><a href="#" className="hover:text-emerald-600 dark:hover:text-emerald-400 transition-colors">Product Roadmap</a></li>
                <li><a href="#" className="hover:text-emerald-600 dark:hover:text-emerald-400 transition-colors">Changelog</a></li>
                <li><a href="#" className="hover:text-emerald-600 dark:hover:text-emerald-400 transition-colors">Compliance & SOC2</a></li>
                <li><a href="#" className="hover:text-emerald-600 dark:hover:text-emerald-400 transition-colors">Contact Support</a></li>
              </ul>
            </div>

            {/* Trust & Legal */}
            <div>
              <h4 className="font-bold text-gray-900 dark:text-white uppercase tracking-wider text-xs mb-5 flex items-center gap-2">
                <ShieldCheck className="w-4 h-4 text-cyan-500" /> Trust & Legal
              </h4>
              <ul className="space-y-3 text-sm font-medium text-gray-500 dark:text-gray-400">
                <li><a href="#" className="hover:text-cyan-600 dark:hover:text-cyan-400 transition-colors">Privacy Policy</a></li>
                <li><a href="#" className="hover:text-cyan-600 dark:hover:text-cyan-400 transition-colors">Terms of Service</a></li>
                <li><a href="#" className="hover:text-cyan-600 dark:hover:text-cyan-400 transition-colors">Data Retention (0%)</a></li>
                <li><a href="#" className="hover:text-cyan-600 dark:hover:text-cyan-400 transition-colors">MIT License</a></li>
              </ul>
            </div>
          </div>

          <div className="pt-8 border-t border-gray-200/80 dark:border-gray-800/80 flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-xs text-gray-500 dark:text-gray-500 font-medium">
              &copy; {new Date().getFullYear()} Pattern AI Intelligence. Crafted for modern enterprise deployments.
            </p>
            <div className="flex items-center gap-2">
              <span className="flex h-2 w-2 rounded-full bg-emerald-500" />
              <span className="text-xs font-bold text-gray-500 uppercase tracking-widest">All Systems Operational</span>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Layout;
