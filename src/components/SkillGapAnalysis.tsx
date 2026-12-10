import React, { useState } from 'react';
import { 
  Compass, 
  Sparkles, 
  CheckCircle2, 
  AlertCircle, 
  BookOpen, 
  Layers, 
  TrendingUp, 
  Check, 
  Bot,
  ArrowRight
} from 'lucide-react';
import { SkillGapResult } from '../types';

interface SkillGapAnalysisProps {
  resumeText: string;
  jobDescription: string;
  onAnalyzeSkillGap: () => Promise<SkillGapResult>;
}

export const SkillGapAnalysis: React.FC<SkillGapAnalysisProps> = ({
  resumeText,
  jobDescription,
  onAnalyzeSkillGap,
}) => {
  const [skillGapResult, setSkillGapResult] = useState<SkillGapResult | null>(null);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleRunAnalysis = async () => {
    setIsAnalyzing(true);
    setError(null);
    try {
      const data = await onAnalyzeSkillGap();
      setSkillGapResult(data);
    } catch (e: any) {
      console.error(e);
      setError(e.message || 'Failed to analyze skill gap. Please ensure a job description is provided.');
    } finally {
      setIsAnalyzing(false);
    }
  };

  return (
    <div className="space-y-6">
      
      {/* Hero Card */}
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
              <Compass className="w-3.5 h-3.5 text-cyan-400" />
              <span>Career Roadmap & Competency Bridge</span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-extrabold text-white">
              Skill-Gap Analysis & Upskilling Roadmap
            </h1>
            <p className="text-sm text-slate-300">
              Identify missing technical frameworks, domain gaps, and soft skills needed to guarantee 100% readiness for your target job post.
            </p>
          </div>

          <button
            onClick={handleRunAnalysis}
            disabled={isAnalyzing || !jobDescription.trim()}
            className="px-6 py-3.5 rounded-xl bg-gradient-to-r from-cyan-600 to-indigo-600 hover:from-cyan-500 hover:to-indigo-500 text-white font-bold text-xs shadow-lg shadow-cyan-600/20 transition cursor-pointer flex items-center space-x-2 whitespace-nowrap disabled:opacity-50"
          >
            {isAnalyzing ? (
              <>
                <Bot className="w-4 h-4 animate-spin text-cyan-300" />
                <span>Evaluating Skill Gaps...</span>
              </>
            ) : (
              <>
                <Sparkles className="w-4 h-4 text-cyan-300" />
                <span>Run Skill-Gap Audit</span>
              </>
            )}
          </button>
        </div>
      </div>

      {skillGapResult && (
        <div className="space-y-6 animate-fadeIn">
          
          {/* Readiness Score Card */}
          <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 shadow-xl grid grid-cols-1 md:grid-cols-3 gap-6 items-center">
            <div className="md:col-span-1 text-center border-r border-slate-800/80 pr-6">
              <span className="text-xs font-bold text-slate-400 uppercase tracking-wider block">Role Match Rating</span>
              <div className="text-5xl font-black text-cyan-400 mt-2">{skillGapResult.matchPercentage}%</div>
              <span className="inline-block mt-3 px-3 py-1 bg-indigo-500/10 border border-indigo-500/20 text-indigo-300 text-xs font-bold rounded-full">
                {skillGapResult.readinessLevel}
              </span>
            </div>

            <div className="md:col-span-2 space-y-3">
              <h3 className="font-bold text-white text-sm flex items-center space-x-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                <span>Verified Mastered Competencies ({skillGapResult.masteredSkills.length})</span>
              </h3>
              <div className="flex flex-wrap gap-1.5">
                {skillGapResult.masteredSkills.map((sk, i) => (
                  <span key={i} className="text-xs px-2.5 py-1 rounded-md bg-emerald-500/10 border border-emerald-500/20 text-emerald-300 font-medium">
                    ✓ {sk}
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* Critical Gaps Section */}
          <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 shadow-xl space-y-4">
            <h2 className="text-base font-bold text-white flex items-center space-x-2">
              <AlertCircle className="w-5 h-5 text-rose-400" />
              <span>Critical Missing Skills & Impact</span>
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {skillGapResult.criticalGaps.map((gap, idx) => (
                <div key={idx} className="bg-slate-950 border border-slate-800 rounded-xl p-4 space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="font-bold text-sm text-slate-100">{gap.skill}</span>
                    <div className="flex items-center space-x-2">
                      <span className="text-[10px] bg-slate-900 px-2 py-0.5 rounded border border-slate-800 text-slate-400 uppercase">
                        {gap.category}
                      </span>
                      <span className={`text-[10px] px-2 py-0.5 rounded font-bold uppercase ${
                        gap.impactOnRole === 'High' ? 'bg-rose-500/20 text-rose-300' : 'bg-amber-500/20 text-amber-300'
                      }`}>
                        {gap.impactOnRole} Impact
                      </span>
                    </div>
                  </div>
                  <p className="text-xs text-slate-300">💡 {gap.recommendation}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Phased Learning Roadmap */}
          <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 shadow-xl space-y-6">
            <h2 className="text-base font-bold text-white flex items-center space-x-2">
              <TrendingUp className="w-5 h-5 text-indigo-400" />
              <span>Actionable Upskilling Roadmap</span>
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {skillGapResult.learningRoadmap.map((item, idx) => (
                <div key={idx} className="bg-slate-950 border border-slate-800 rounded-xl p-5 space-y-3 relative overflow-hidden">
                  <div className="flex items-center justify-between border-b border-slate-800 pb-2">
                    <span className="text-xs font-black uppercase tracking-wider text-cyan-400">{item.phase}</span>
                    <span className="text-[11px] text-slate-400 font-semibold bg-slate-900 px-2 py-0.5 rounded border border-slate-800">
                      {item.timeframe}
                    </span>
                  </div>

                  <h3 className="font-bold text-white text-sm">{item.focus}</h3>

                  <div className="space-y-1.5 pt-2">
                    <span className="text-[11px] font-semibold text-slate-400 block">Recommended Action Items / Projects:</span>
                    <ul className="space-y-1.5 text-xs text-slate-300">
                      {item.suggestedProjectsOrCourses.map((proj, pIdx) => (
                        <li key={pIdx} className="flex items-start space-x-2">
                          <ArrowRight className="w-3.5 h-3.5 text-cyan-400 shrink-0 mt-0.5" />
                          <span>{proj}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
