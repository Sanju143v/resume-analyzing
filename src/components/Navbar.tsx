import React from 'react';
import { 
  FileSearch, 
  FileText, 
  Mail, 
  Compass, 
  DollarSign, 
  MessageSquare, 
  Linkedin, 
  Sparkles,
  RotateCcw,
  Bot
} from 'lucide-react';
import { ActiveTab } from '../types';

interface NavbarProps {
  activeTab: ActiveTab;
  setActiveTab: (tab: ActiveTab) => void;
  onLoadSampleData: () => void;
  isAnalyzing: boolean;
}

export const Navbar: React.FC<NavbarProps> = ({
  activeTab,
  setActiveTab,
  onLoadSampleData,
  isAnalyzing
}) => {
  const navItems: Array<{ id: ActiveTab; label: string; icon: React.ReactNode; badge?: string }> = [
    { id: 'ats_analyzer', label: 'ATS Analyzer', icon: <FileSearch className="w-4 h-4" />, badge: 'AI Core' },
    { id: 'resume_builder', label: 'Resume Builder', icon: <FileText className="w-4 h-4" /> },
    { id: 'cover_letter', label: 'Cover Letter', icon: <Mail className="w-4 h-4" /> },
    { id: 'skill_gap', label: 'Skill Gap', icon: <Compass className="w-4 h-4" /> },
    { id: 'salary_advisor', label: 'Salary Negotiator', icon: <DollarSign className="w-4 h-4" /> },
    { id: 'mock_interview', label: 'Mock Interview', icon: <MessageSquare className="w-4 h-4" /> },
    { id: 'linkedin_tools', label: 'LinkedIn & Tools', icon: <Linkedin className="w-4 h-4" /> },
  ];

  return (
    <header className="sticky top-0 z-50 bg-[#09090b]/90 backdrop-blur-md border-b border-slate-800 text-slate-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          
          {/* Logo & Branding */}
          <div className="flex items-center space-x-3 cursor-pointer" onClick={() => setActiveTab('ats_analyzer')}>
            <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-indigo-600 via-violet-600 to-cyan-400 p-[1.5px] shadow-lg shadow-indigo-500/20">
              <div className="w-full h-full bg-[#0d121f] rounded-[10px] flex items-center justify-center">
                <Sparkles className="w-5 h-5 text-cyan-400 animate-pulse" />
              </div>
            </div>
            <div>
              <div className="flex items-center space-x-2">
                <span className="font-bold text-lg tracking-tight bg-gradient-to-r from-white via-slate-100 to-slate-300 bg-clip-text text-transparent">
                  ResuMatch <span className="text-cyan-400">AI</span>
                </span>
                <span className="text-[10px] uppercase font-semibold tracking-wider bg-indigo-500/10 text-indigo-400 px-2 py-0.5 rounded-full border border-indigo-500/20">
                  ATS Pro 2026
                </span>
              </div>
              <p className="text-xs text-slate-400 hidden sm:block">
                Semantic ATS Scoring & Career Intelligence
              </p>
            </div>
          </div>

          {/* Controls Right */}
          <div className="flex items-center space-x-3">
            {isAnalyzing && (
              <div className="flex items-center space-x-2 px-3 py-1.5 rounded-lg bg-cyan-500/10 border border-cyan-500/30 text-cyan-300 text-xs font-medium animate-pulse">
                <Bot className="w-4 h-4 animate-spin text-cyan-400" />
                <span>AI Processing...</span>
              </div>
            )}

            <button
              id="load-sample-data-btn"
              onClick={onLoadSampleData}
              className="flex items-center space-x-1.5 px-3 py-1.5 rounded-lg bg-slate-800/80 hover:bg-slate-700/80 text-slate-300 hover:text-white border border-slate-700 text-xs font-medium transition-colors"
              title="Load demo resume and job description"
            >
              <RotateCcw className="w-3.5 h-3.5 text-cyan-400" />
              <span className="hidden md:inline">Load Demo Data</span>
            </button>
          </div>
        </div>

        {/* Tab Bar Navigation */}
        <nav className="flex space-x-1 overflow-x-auto pb-2 scrollbar-none pt-1">
          {navItems.map((item) => {
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                id={`nav-tab-${item.id}`}
                onClick={() => setActiveTab(item.id)}
                className={`flex items-center space-x-2 px-3.5 py-2 rounded-lg text-xs font-medium whitespace-nowrap transition-all duration-150 ${
                  isActive
                    ? 'bg-gradient-to-r from-indigo-600/90 to-violet-600/90 text-white shadow-md shadow-indigo-600/20 border border-indigo-400/30'
                    : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/50 border border-transparent'
                }`}
              >
                {item.icon}
                <span>{item.label}</span>
                {item.badge && (
                  <span className={`ml-1 text-[9px] px-1.5 py-0.2 rounded font-bold uppercase tracking-wider ${
                    isActive ? 'bg-white/20 text-white' : 'bg-cyan-500/20 text-cyan-300'
                  }`}>
                    {item.badge}
                  </span>
                )}
              </button>
            );
          })}
        </nav>
      </div>
    </header>
  );
};
