import React, { useState } from 'react';
import { 
  FileText, 
  Upload, 
  Sparkles, 
  CheckCircle2, 
  XCircle, 
  AlertTriangle, 
  ArrowRight, 
  Layers, 
  Zap, 
  Copy, 
  Check, 
  FileCheck,
  Building2,
  ListChecks,
  ChevronDown,
  ChevronUp
} from 'lucide-react';
import { ATSAnalysisResult, ResumeData } from '../types';

interface ATSAnalyzerProps {
  resumeText: string;
  setResumeText: (text: string) => void;
  jobDescription: string;
  setJobDescription: (jd: string) => void;
  analysisResult: ATSAnalysisResult | null;
  isAnalyzing: boolean;
  onAnalyze: (pdfBase64?: string) => void;
  onApplyBulletFix: (original: string, improved: string) => void;
  onAddSkillToResume: (skill: string) => void;
  resumeData: ResumeData;
}

export const ATSAnalyzer: React.FC<ATSAnalyzerProps> = ({
  resumeText,
  setResumeText,
  jobDescription,
  setJobDescription,
  analysisResult,
  isAnalyzing,
  onAnalyze,
  onApplyBulletFix,
  onAddSkillToResume,
}) => {
  const [inputMode, setInputMode] = useState<'text' | 'file'>('text');
  const [pdfFileName, setPdfFileName] = useState<string | null>(null);
  const [pdfBase64, setPdfBase64] = useState<string | undefined>(undefined);
  const [copiedIndex, setCopiedIndex] = useState<number | null>(null);
  const [openSectionIndex, setOpenSectionIndex] = useState<number | null>(0);

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setPdfFileName(file.name);

    if (file.type === 'application/pdf') {
      const reader = new FileReader();
      reader.onload = () => {
        const resultStr = reader.result as string;
        const base64Data = resultStr.split(',')[1];
        setPdfBase64(base64Data);
      };
      reader.readAsDataURL(file);
    } else {
      // Plain text file
      const reader = new FileReader();
      reader.onload = (event) => {
        const content = event.target?.result as string;
        setResumeText(content);
        setPdfBase64(undefined);
      };
      reader.readAsText(file);
    }
  };

  const handleCopyText = (text: string, index: number) => {
    navigator.clipboard.writeText(text);
    setCopiedIndex(index);
    setTimeout(() => setCopiedIndex(null), 2000);
  };

  const getScoreColor = (score: number) => {
    if (score >= 80) return { stroke: '#10b981', bg: 'bg-emerald-500/10', text: 'text-emerald-400', border: 'border-emerald-500/30' };
    if (score >= 65) return { stroke: '#f59e0b', bg: 'bg-amber-500/10', text: 'text-amber-400', border: 'border-amber-500/30' };
    return { stroke: '#ef4444', bg: 'bg-rose-500/10', text: 'text-rose-400', border: 'border-rose-500/30' };
  };

  return (
    <div className="space-y-8">
      {/* Top Banner Header */}
      <div className="relative overflow-hidden rounded-2xl bg-gradient-to-r from-slate-900 via-indigo-950 to-slate-900 border border-slate-800 p-6 sm:p-8 shadow-2xl">
        <div className="absolute top-0 right-0 w-96 h-96 bg-indigo-500/10 rounded-full blur-3xl pointer-events-none" />
        <div className="relative z-10 max-w-3xl">
          <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-indigo-500/10 border border-indigo-500/20 text-indigo-300 text-xs font-semibold mb-4">
            <Zap className="w-3.5 h-3.5 text-cyan-400" />
            <span>Semantic Deep Learning Engine v3.6</span>
          </div>
          <h1 className="text-2xl sm:text-4xl font-extrabold text-white tracking-tight leading-tight">
            Enterprise ATS Resume Auditor
          </h1>
          <p className="mt-2 text-sm sm:text-base text-slate-300 leading-relaxed">
            Unlike legacy keyword-counting scripts, ResuMatch AI uses deep LLM semantic comprehension to grade candidate authority, metric density, formatting parsability, and context-aware job alignment.
          </p>
        </div>
      </div>

      {/* Input Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        
        {/* Left Column: Resume Input */}
        <div className="bg-slate-900/90 border border-slate-800 rounded-2xl p-5 sm:p-6 space-y-4 shadow-xl">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-2">
              <FileText className="w-5 h-5 text-indigo-400" />
              <h2 className="font-bold text-slate-100 text-base">Candidate Resume</h2>
            </div>
            
            {/* Input Mode Switcher */}
            <div className="flex bg-slate-950 p-1 rounded-lg border border-slate-800 text-xs">
              <button
                type="button"
                id="resume-input-mode-text"
                onClick={() => setInputMode('text')}
                className={`px-3 py-1 rounded-md transition-colors font-medium ${
                  inputMode === 'text' ? 'bg-indigo-600 text-white shadow' : 'text-slate-400 hover:text-slate-200'
                }`}
              >
                Paste Text
              </button>
              <button
                type="button"
                id="resume-input-mode-file"
                onClick={() => setInputMode('file')}
                className={`px-3 py-1 rounded-md transition-colors font-medium ${
                  inputMode === 'file' ? 'bg-indigo-600 text-white shadow' : 'text-slate-400 hover:text-slate-200'
                }`}
              >
                Upload PDF / File
              </button>
            </div>
          </div>

          {inputMode === 'text' ? (
            <div className="relative">
              <textarea
                id="resume-text-input"
                value={resumeText}
                onChange={(e) => setResumeText(e.target.value)}
                placeholder="Paste raw resume text here (e.g. Work Experience, Education, Skills, Projects)..."
                rows={12}
                className="w-full bg-slate-950 border border-slate-800 rounded-xl p-4 text-xs font-mono text-slate-200 placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition"
              />
              <div className="absolute bottom-3 right-3 text-[11px] text-slate-500 bg-slate-900/80 px-2 py-0.5 rounded border border-slate-800">
                {resumeText.length} chars
              </div>
            </div>
          ) : (
            <div className="border-2 border-dashed border-slate-800 hover:border-indigo-500/50 bg-slate-950/50 rounded-xl p-8 text-center transition cursor-pointer">
              <input
                type="file"
                id="resume-file-upload-input"
                accept=".pdf,.txt,.doc,.docx"
                onChange={handleFileUpload}
                className="hidden"
              />
              <label htmlFor="resume-file-upload-input" className="cursor-pointer space-y-3 block">
                <div className="w-12 h-12 rounded-full bg-indigo-500/10 text-indigo-400 flex items-center justify-center mx-auto border border-indigo-500/20">
                  <Upload className="w-6 h-6" />
                </div>
                <div>
                  <p className="text-sm font-semibold text-slate-200">
                    {pdfFileName ? pdfFileName : 'Click to upload PDF or Document'}
                  </p>
                  <p className="text-xs text-slate-400 mt-1">
                    Supports PDF, DOCX, TXT. PDF files are processed directly via Gemini Vision!
                  </p>
                </div>
              </label>
            </div>
          )}
        </div>

        {/* Right Column: Job Description Input */}
        <div className="bg-slate-900/90 border border-slate-800 rounded-2xl p-5 sm:p-6 space-y-4 shadow-xl">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-2">
              <Building2 className="w-5 h-5 text-cyan-400" />
              <h2 className="font-bold text-slate-100 text-base">Target Job Description (JD)</h2>
            </div>
            <span className="text-xs text-slate-400 bg-slate-800/80 px-2.5 py-1 rounded-md border border-slate-700">
              Target Role Match
            </span>
          </div>

          <div className="relative">
            <textarea
              id="job-description-input"
              value={jobDescription}
              onChange={(e) => setJobDescription(e.target.value)}
              placeholder="Paste the target Job Description (Requirements, Responsibilities, Preferred Qualifications)..."
              rows={12}
              className="w-full bg-slate-950 border border-slate-800 rounded-xl p-4 text-xs font-mono text-slate-200 placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-cyan-500 focus:border-transparent transition"
            />
            <div className="absolute bottom-3 right-3 text-[11px] text-slate-500 bg-slate-900/80 px-2 py-0.5 rounded border border-slate-800">
              {jobDescription.length} chars
            </div>
          </div>
        </div>
      </div>

      {/* Action Button */}
      <div className="flex justify-center">
        <button
          id="run-ats-analysis-btn"
          onClick={() => onAnalyze(inputMode === 'file' ? pdfBase64 : undefined)}
          disabled={
            isAnalyzing ||
            (inputMode === 'text' && !resumeText.trim()) ||
            (inputMode === 'file' && !pdfBase64)
          }
          className="group relative inline-flex items-center justify-center px-8 py-4 rounded-xl text-base font-bold text-white bg-gradient-to-r from-blue-600 via-indigo-600 to-cyan-500 hover:from-blue-500 hover:to-cyan-400 shadow-xl shadow-blue-600/25 hover:shadow-blue-500/40 transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer"
        >
          {isAnalyzing ? (
            <div className="flex items-center space-x-3">
              <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
              <span>Analyzing Semantic ATS Alignment...</span>
            </div>
          ) : (
            <div className="flex items-center space-x-3">
              <Sparkles className="w-5 h-5 text-cyan-300 group-hover:rotate-12 transition-transform" />
              <span>
                {inputMode === 'file' && pdfFileName
                  ? `Audit PDF: ${pdfFileName}`
                  : 'Run Deep Semantic ATS Audit'}
              </span>
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </div>
          )}
        </button>
      </div>

      {/* Results Section */}
      {analysisResult && (
        <div className="space-y-8 animate-fadeIn">
          
          {/* Main Score Hero Card */}
          <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 sm:p-8 shadow-2xl space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-center">
              
              {/* Radial Score Gauge (Col 1-5) */}
              <div className="md:col-span-5 flex flex-col items-center justify-center p-6 bg-slate-950/60 rounded-xl border border-slate-800/80">
                <div className="relative w-44 h-44 flex items-center justify-center">
                  <svg className="w-full h-full transform -rotate-90">
                    <circle
                      cx="88"
                      cy="88"
                      r="70"
                      stroke="#1e293b"
                      strokeWidth="12"
                      fill="transparent"
                    />
                    <circle
                      cx="88"
                      cy="88"
                      r="70"
                      stroke={getScoreColor(analysisResult.overallScore).stroke}
                      strokeWidth="12"
                      strokeDasharray={440}
                      strokeDashoffset={440 - (440 * analysisResult.overallScore) / 100}
                      strokeLinecap="round"
                      fill="transparent"
                      className="transition-all duration-1000 ease-out"
                    />
                  </svg>
                  <div className="absolute flex flex-col items-center">
                    <span className="text-4xl font-black text-white tracking-tight">
                      {analysisResult.overallScore}
                    </span>
                    <span className="text-xs uppercase font-bold text-slate-400 tracking-wider">
                      out of 100
                    </span>
                  </div>
                </div>

                <div className={`mt-4 px-4 py-1.5 rounded-full border text-xs font-bold ${getScoreColor(analysisResult.overallScore).bg} ${getScoreColor(analysisResult.overallScore).text} ${getScoreColor(analysisResult.overallScore).border}`}>
                  Match Status: {analysisResult.matchRating}
                </div>
              </div>

              {/* Sub-Scores & Executive Summary (Col 6-12) */}
              <div className="md:col-span-7 space-y-5">
                <div>
                  <h3 className="text-lg font-bold text-white flex items-center space-x-2">
                    <FileCheck className="w-5 h-5 text-indigo-400" />
                    <span>Executive AI Assessment</span>
                  </h3>
                  <p className="text-sm text-slate-300 mt-2 leading-relaxed bg-slate-950/40 p-3.5 rounded-xl border border-slate-800/60">
                    {analysisResult.executiveSummary}
                  </p>
                </div>

                {/* Sub-score Progress Bars */}
                <div className="space-y-3 pt-2">
                  <h4 className="text-xs uppercase font-semibold text-slate-400 tracking-wider">
                    5-Dimension Semantic Breakdown
                  </h4>

                  {Object.entries(analysisResult.subScores).map(([key, val]) => {
                    const numVal = Number(val) || 0;
                    const labelMap: Record<string, string> = {
                      keywordMatch: 'Keyword & Competency Match',
                      formattingParsability: 'Formatting & ATS Parsability',
                      quantifiableImpact: 'Quantifiable Metrics & Impact',
                      actionVerbStrength: 'Action Verb Strength',
                      relevanceAndTone: 'Tone & Role Relevance'
                    };
                    const color = getScoreColor(numVal);
                    return (
                      <div key={key} className="space-y-1">
                        <div className="flex justify-between text-xs font-medium">
                          <span className="text-slate-300">{labelMap[key] || key}</span>
                          <span className={color.text}>{numVal}%</span>
                        </div>
                        <div className="w-full h-2 bg-slate-950 rounded-full overflow-hidden border border-slate-800">
                          <div
                            className="h-full rounded-full transition-all duration-500"
                            style={{
                              width: `${numVal}%`,
                              backgroundColor: color.stroke
                            }}
                          />
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>

            {/* Top Priority Fixes Callout */}
            {analysisResult.topPriorityFixes?.length > 0 && (
              <div className="bg-amber-500/10 border border-amber-500/20 rounded-xl p-4 space-y-2">
                <div className="flex items-center space-x-2 text-amber-400 font-bold text-sm">
                  <AlertTriangle className="w-4 h-4" />
                  <span>Top Priority Action Items to Increase Score</span>
                </div>
                <ul className="grid grid-cols-1 md:grid-cols-2 gap-2 text-xs text-amber-200/90 pl-5 list-disc">
                  {analysisResult.topPriorityFixes.map((fix, idx) => (
                    <li key={idx}>{fix}</li>
                  ))}
                </ul>
              </div>
            )}
          </div>

          {/* Hard Skills & Soft Skills Analysis */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            
            {/* Hard Skills Box */}
            <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 space-y-4 shadow-xl">
              <h3 className="font-bold text-slate-100 text-sm uppercase tracking-wider flex items-center space-x-2">
                <Layers className="w-4 h-4 text-cyan-400" />
                <span>Hard Skills & Technical Domain</span>
              </h3>

              <div className="space-y-3">
                <div>
                  <span className="text-xs font-semibold text-emerald-400 block mb-1.5">
                    Found in Resume ({analysisResult.hardSkillsFound.length}):
                  </span>
                  <div className="flex flex-wrap gap-1.5">
                    {analysisResult.hardSkillsFound.map((skill, i) => (
                      <span key={i} className="inline-flex items-center space-x-1 text-xs px-2.5 py-1 rounded-md bg-emerald-500/10 border border-emerald-500/20 text-emerald-300">
                        <CheckCircle2 className="w-3 h-3 text-emerald-400" />
                        <span>{skill}</span>
                      </span>
                    ))}
                  </div>
                </div>

                <div>
                  <span className="text-xs font-semibold text-rose-400 block mb-1.5">
                    Missing Required Skills ({analysisResult.hardSkillsMissing.length}):
                  </span>
                  <div className="flex flex-wrap gap-1.5">
                    {analysisResult.hardSkillsMissing.map((skill, i) => (
                      <button
                        key={i}
                        type="button"
                        onClick={() => onAddSkillToResume(skill)}
                        className="inline-flex items-center space-x-1 text-xs px-2.5 py-1 rounded-md bg-rose-500/10 border border-rose-500/20 text-rose-300 hover:bg-rose-500/20 transition cursor-pointer group"
                        title="Click to add skill to your resume builder"
                      >
                        <XCircle className="w-3 h-3 text-rose-400" />
                        <span>{skill}</span>
                        <span className="text-[10px] bg-rose-500/20 px-1 rounded text-rose-200 opacity-0 group-hover:opacity-100 transition">
                          + Add
                        </span>
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* Soft Skills & Overused Buzzwords Box */}
            <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 space-y-4 shadow-xl">
              <h3 className="font-bold text-slate-100 text-sm uppercase tracking-wider flex items-center space-x-2">
                <ListChecks className="w-4 h-4 text-violet-400" />
                <span>Soft Competencies & Buzzwords Audit</span>
              </h3>

              <div className="space-y-3">
                <div>
                  <span className="text-xs font-semibold text-emerald-400 block mb-1.5">
                    Soft Skills Matched ({analysisResult.softSkillsFound.length}):
                  </span>
                  <div className="flex flex-wrap gap-1.5">
                    {analysisResult.softSkillsFound.map((skill, i) => (
                      <span key={i} className="inline-flex items-center space-x-1 text-xs px-2.5 py-1 rounded-md bg-emerald-500/10 border border-emerald-500/20 text-emerald-300">
                        <CheckCircle2 className="w-3 h-3 text-emerald-400" />
                        <span>{skill}</span>
                      </span>
                    ))}
                  </div>
                </div>

                {analysisResult.overusedBuzzwords?.length > 0 && (
                  <div>
                    <span className="text-xs font-semibold text-amber-400 block mb-1.5">
                      Overused Fluff / Buzzwords Flagged:
                    </span>
                    <div className="flex flex-wrap gap-1.5">
                      {analysisResult.overusedBuzzwords.map((bw, i) => (
                        <span key={i} className="text-xs px-2.5 py-1 rounded-md bg-amber-500/10 border border-amber-500/20 text-amber-300">
                          ⚠️ "{bw}"
                        </span>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* Section-by-Section Audit Accordions */}
          <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 space-y-4 shadow-xl">
            <h3 className="font-bold text-white text-base flex items-center space-x-2">
              <ListChecks className="w-5 h-5 text-indigo-400" />
              <span>Section-by-Section Structural Audit</span>
            </h3>

            <div className="space-y-3">
              {analysisResult.sectionAudits.map((sec, idx) => {
                const isOpen = openSectionIndex === idx;
                const statusColor = sec.status === 'excellent' 
                  ? 'text-emerald-400 border-emerald-500/30 bg-emerald-500/10'
                  : sec.status === 'good'
                  ? 'text-cyan-400 border-cyan-500/30 bg-cyan-500/10'
                  : 'text-amber-400 border-amber-500/30 bg-amber-500/10';

                return (
                  <div key={idx} className="border border-slate-800 rounded-xl overflow-hidden bg-slate-950/50">
                    <button
                      type="button"
                      onClick={() => setOpenSectionIndex(isOpen ? null : idx)}
                      className="w-full flex items-center justify-between p-4 text-left hover:bg-slate-800/40 transition cursor-pointer"
                    >
                      <div className="flex items-center space-x-3">
                        <span className={`text-xs px-2.5 py-1 rounded-md border font-bold uppercase tracking-wider ${statusColor}`}>
                          {sec.score}/100
                        </span>
                        <span className="font-semibold text-slate-100 text-sm">{sec.sectionName}</span>
                      </div>
                      <div className="flex items-center space-x-2 text-slate-400">
                        <span className="text-xs hidden sm:inline">{sec.feedback}</span>
                        {isOpen ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
                      </div>
                    </button>

                    {isOpen && (
                      <div className="p-4 border-t border-slate-800 bg-slate-900/80 space-y-3 text-xs">
                        {sec.issues.length > 0 && (
                          <div>
                            <span className="font-semibold text-rose-400 block mb-1">Issues Identified:</span>
                            <ul className="list-disc pl-5 space-y-1 text-slate-300">
                              {sec.issues.map((iss, i) => <li key={i}>{iss}</li>)}
                            </ul>
                          </div>
                        )}

                        {sec.quickFixes.length > 0 && (
                          <div>
                            <span className="font-semibold text-emerald-400 block mb-1">Recommended Fixes:</span>
                            <ul className="list-disc pl-5 space-y-1 text-slate-300">
                              {sec.quickFixes.map((fix, i) => <li key={i}>{fix}</li>)}
                            </ul>
                          </div>
                        )}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>

          {/* AI Suggested Bullet Point Improvements */}
          {analysisResult.suggestedBulletFixes?.length > 0 && (
            <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 space-y-4 shadow-xl">
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-2">
                  <Sparkles className="w-5 h-5 text-cyan-400" />
                  <h3 className="font-bold text-white text-base">AI Metric-Driven Bullet Point Enhancements</h3>
                </div>
                <span className="text-xs text-cyan-400 bg-cyan-500/10 border border-cyan-500/20 px-2.5 py-1 rounded-md">
                  1-Click Apply to Builder
                </span>
              </div>

              <div className="space-y-4">
                {analysisResult.suggestedBulletFixes.map((fixItem, idx) => (
                  <div key={idx} className="bg-slate-950 border border-slate-800 rounded-xl p-4 space-y-3">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      
                      {/* Original */}
                      <div className="bg-slate-900 p-3 rounded-lg border border-slate-800 text-xs">
                        <span className="text-[10px] uppercase font-bold text-rose-400 block mb-1">Original Bullet:</span>
                        <p className="text-slate-300 italic">"{fixItem.original}"</p>
                      </div>

                      {/* Improved */}
                      <div className="bg-indigo-950/30 p-3 rounded-lg border border-indigo-500/30 text-xs space-y-2">
                        <div className="flex items-center justify-between">
                          <span className="text-[10px] uppercase font-bold text-emerald-400">Improved High-Impact Version:</span>
                          <button
                            type="button"
                            onClick={() => onApplyBulletFix(fixItem.original, fixItem.improved)}
                            className="text-[11px] px-2 py-0.5 rounded bg-emerald-500/20 text-emerald-300 hover:bg-emerald-500/30 border border-emerald-500/30 font-semibold cursor-pointer transition"
                          >
                            Apply to Resume
                          </button>
                        </div>
                        <p className="text-slate-100 font-medium">"{fixItem.improved}"</p>
                      </div>
                    </div>

                    <p className="text-[11px] text-slate-400 bg-slate-900/50 p-2 rounded border border-slate-800/80">
                      💡 <strong className="text-slate-300">Why this improves score:</strong> {fixItem.reason}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
};
