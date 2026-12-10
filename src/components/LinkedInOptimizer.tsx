import React, { useState } from 'react';
import { 
  Linkedin, 
  Sparkles, 
  Copy, 
  Check, 
  Layers, 
  Search, 
  CheckCircle2, 
  Bot
} from 'lucide-react';
import { LinkedInOptimization } from '../types';

interface LinkedInOptimizerProps {
  resumeText: string;
  jobDescription: string;
  onOptimizeLinkedIn: (targetRole: string) => Promise<LinkedInOptimization>;
}

export const LinkedInOptimizer: React.FC<LinkedInOptimizerProps> = ({
  resumeText,
  jobDescription,
  onOptimizeLinkedIn,
}) => {
  const [targetRole, setTargetRole] = useState('Senior Full Stack & AI Lead');
  const [linkedInResult, setLinkedInResult] = useState<LinkedInOptimization | null>(null);
  const [isGenerating, setIsGenerating] = useState(false);
  const [copiedIndex, setCopiedIndex] = useState<number | null>(null);
  const [error, setError] = useState<string | null>(null);

  const handleGenerate = async () => {
    setIsGenerating(true);
    setError(null);
    try {
      const data = await onOptimizeLinkedIn(targetRole);
      setLinkedInResult(data);
    } catch (e: any) {
      console.error(e);
      setError(e.message || 'Failed to optimize LinkedIn profile. Please try again.');
    } finally {
      setIsGenerating(false);
    }
  };

  const handleCopy = (text: string, idx: number) => {
    navigator.clipboard.writeText(text);
    setCopiedIndex(idx);
    setTimeout(() => setCopiedIndex(null), 2000);
  };

  return (
    <div className="space-y-6">
      
      {/* Hero Header */}
      <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 sm:p-8 shadow-xl">

      {error && (
        <div className="bg-rose-950/80 border border-rose-500/50 rounded-xl p-4 text-xs font-semibold text-rose-200 flex items-center justify-between mb-4">
          <span>{error}</span>
          <button onClick={() => setError(null)} className="text-rose-400 hover:text-white">✕</button>
        </div>
      )}
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div className="max-w-2xl space-y-2">
            <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/20 text-cyan-300 text-xs font-semibold">
              <Linkedin className="w-3.5 h-3.5 text-cyan-400" />
              <span>Recruiter Visibility & Search Indexing</span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-extrabold text-white">
              LinkedIn Profile & Recruiter Keyword Tuner
            </h1>
            <p className="text-sm text-slate-300">
              Transform your resume into high-converting LinkedIn headlines, first-person narrative summaries, and recruiter search keywords.
            </p>
          </div>

          <button
            onClick={handleGenerate}
            disabled={isGenerating || !resumeText.trim()}
            className="px-6 py-3.5 rounded-xl bg-gradient-to-r from-cyan-600 to-blue-600 hover:from-cyan-500 hover:to-blue-500 text-white font-bold text-xs shadow-lg shadow-cyan-600/20 transition cursor-pointer flex items-center space-x-2 whitespace-nowrap"
          >
            {isGenerating ? (
              <>
                <Bot className="w-4 h-4 animate-spin text-cyan-300" />
                <span>Optimizing Profile Assets...</span>
              </>
            ) : (
              <>
                <Sparkles className="w-4 h-4 text-cyan-300" />
                <span>Optimize LinkedIn Assets</span>
              </>
            )}
          </button>
        </div>
      </div>

      {linkedInResult && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 animate-fadeIn">
          
          {/* Headlines & About Section (Col 1-7) */}
          <div className="lg:col-span-7 bg-slate-900 border border-slate-800 rounded-2xl p-6 shadow-xl space-y-6">
            
            {/* Headlines */}
            <div className="space-y-3">
              <h2 className="text-sm font-bold text-white flex items-center space-x-2 uppercase tracking-wider">
                <Sparkles className="w-4 h-4 text-cyan-400" />
                <span>Recruiter Search Headlines (Pick One)</span>
              </h2>

              <div className="space-y-2">
                {linkedInResult.headlineOptions.map((hl, idx) => (
                  <div key={idx} className="bg-slate-950 border border-slate-800 rounded-xl p-3.5 flex items-center justify-between text-xs space-x-3">
                    <span className="text-slate-100 font-medium">{hl}</span>
                    <button
                      onClick={() => handleCopy(hl, idx)}
                      className="px-2.5 py-1 bg-cyan-500/20 text-cyan-300 hover:bg-cyan-500/30 border border-cyan-500/30 rounded font-semibold cursor-pointer shrink-0"
                    >
                      {copiedIndex === idx ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
                    </button>
                  </div>
                ))}
              </div>
            </div>

            {/* About Section Narrative */}
            <div className="space-y-3 pt-2">
              <div className="flex items-center justify-between">
                <h2 className="text-sm font-bold text-white flex items-center space-x-2 uppercase tracking-wider">
                  <Linkedin className="w-4 h-4 text-cyan-400" />
                  <span>LinkedIn 'About' Narrative Summary</span>
                </h2>
                <button
                  onClick={() => handleCopy(linkedInResult.aboutSection, 99)}
                  className="text-xs px-2.5 py-1 bg-slate-800 text-slate-200 hover:bg-slate-700 rounded border border-slate-700 font-semibold cursor-pointer flex items-center space-x-1"
                >
                  {copiedIndex === 99 ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
                  <span>{copiedIndex === 99 ? 'Copied' : 'Copy About'}</span>
                </button>
              </div>

              <div className="bg-slate-950 border border-slate-800 rounded-xl p-4 text-xs text-slate-200 leading-relaxed font-sans whitespace-pre-line">
                {linkedInResult.aboutSection}
              </div>
            </div>
          </div>

          {/* Keywords & Recruiter Search Optimizations (Col 8-12) */}
          <div className="lg:col-span-5 space-y-6">
            
            {/* Recruiter Search Keywords */}
            <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 shadow-xl space-y-3">
              <h2 className="text-sm font-bold text-white flex items-center space-x-2 uppercase tracking-wider">
                <Search className="w-4 h-4 text-emerald-400" />
                <span>High-Frequency Search Keywords</span>
              </h2>

              <div className="flex flex-wrap gap-1.5">
                {linkedInResult.recruiterKeywords.map((kw, i) => (
                  <span key={i} className="text-xs px-2.5 py-1 rounded-md bg-emerald-500/10 border border-emerald-500/20 text-emerald-300 font-medium">
                    🔍 {kw}
                  </span>
                ))}
              </div>
            </div>

            {/* Suggested Improvements */}
            <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 shadow-xl space-y-3">
              <h2 className="text-sm font-bold text-white flex items-center space-x-2 uppercase tracking-wider">
                <CheckCircle2 className="w-4 h-4 text-cyan-400" />
                <span>Profile Conversion Tips</span>
              </h2>

              <ul className="space-y-2 text-xs text-slate-300 list-disc pl-5">
                {linkedInResult.suggestedImprovements.map((tip, i) => (
                  <li key={i}>{tip}</li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
