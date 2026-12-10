import React, { useState } from 'react';
import { 
  DollarSign, 
  Sparkles, 
  TrendingUp, 
  Copy, 
  Check, 
  MessageSquare, 
  ShieldAlert, 
  Award, 
  ChevronRight,
  Bot
} from 'lucide-react';
import { SalaryAdvisorResult } from '../types';

interface SalaryNegotiationProps {
  onCalculateSalaryStrategy: (params: { jobTitle: string; location: string; experienceLevel: string; currentOffer?: string }) => Promise<SalaryAdvisorResult>;
}

export const SalaryNegotiation: React.FC<SalaryNegotiationProps> = ({
  onCalculateSalaryStrategy,
}) => {
  const [jobTitle, setJobTitle] = useState('Staff / Lead Full Stack Engineer');
  const [location, setLocation] = useState('San Francisco, CA (or Remote US)');
  const [experienceLevel, setExperienceLevel] = useState('Senior (6+ years)');
  const [currentOffer, setCurrentOffer] = useState('$195,000');

  const [advisorResult, setAdvisorResult] = useState<SalaryAdvisorResult | null>(null);
  const [isCalculating, setIsCalculating] = useState(false);
  const [copiedIndex, setCopiedIndex] = useState<number | null>(null);
  const [error, setError] = useState<string | null>(null);

  const handleCalculate = async () => {
    setIsCalculating(true);
    setError(null);
    try {
      const data = await onCalculateSalaryStrategy({
        jobTitle,
        location,
        experienceLevel,
        currentOffer
      });
      setAdvisorResult(data);
    } catch (e: any) {
      console.error(e);
      setError(e.message || 'Failed to generate salary negotiation analysis. Please try again.');
    } finally {
      setIsCalculating(false);
    }
  };

  const handleCopyScript = (scriptText: string, index: number) => {
    navigator.clipboard.writeText(scriptText);
    setCopiedIndex(index);
    setTimeout(() => setCopiedIndex(null), 2000);
  };

  return (
    <div className="space-y-6">
      
      {/* Hero Header */}
      <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 sm:p-8 shadow-xl">
        <div className="max-w-2xl space-y-2">
          <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-300 text-xs font-semibold">
            <DollarSign className="w-3.5 h-3.5 text-emerald-400" />
            <span>2026 Executive Compensation Intelligence</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-white">
            AI Salary Negotiation Assistant
          </h1>
          <p className="text-sm text-slate-300">
            Determine exact market value ranges, calculate your leverage score, and get copyable email & verbal negotiation scripts tailored to your offer.
          </p>
        </div>
      </div>

      {error && (
        <div className="bg-rose-950/80 border border-rose-500/50 rounded-xl p-4 text-xs font-semibold text-rose-200 flex items-center justify-between">
          <span>{error}</span>
          <button onClick={() => setError(null)} className="text-rose-400 hover:text-white">✕</button>
        </div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        
        {/* Left Column: Input Panel (Col 1-5) */}
        <div className="lg:col-span-5 bg-slate-900 border border-slate-800 rounded-2xl p-5 sm:p-6 space-y-4 shadow-xl">
          <h2 className="text-base font-bold text-white flex items-center space-x-2">
            <TrendingUp className="w-4 h-4 text-emerald-400" />
            <span>Role & Compensation Offer Data</span>
          </h2>

          <div className="space-y-3.5 text-xs">
            <div>
              <label className="font-medium text-slate-400 block mb-1">Target Job Title</label>
              <input
                type="text"
                value={jobTitle}
                onChange={(e) => setJobTitle(e.target.value)}
                className="w-full bg-slate-950 border border-slate-800 rounded-xl p-3 text-white focus:ring-2 focus:ring-emerald-500"
              />
            </div>

            <div>
              <label className="font-medium text-slate-400 block mb-1">Location / Remote Status</label>
              <input
                type="text"
                value={location}
                onChange={(e) => setLocation(e.target.value)}
                className="w-full bg-slate-950 border border-slate-800 rounded-xl p-3 text-white focus:ring-2 focus:ring-emerald-500"
              />
            </div>

            <div>
              <label className="font-medium text-slate-400 block mb-1">Experience Level</label>
              <input
                type="text"
                value={experienceLevel}
                onChange={(e) => setExperienceLevel(e.target.value)}
                className="w-full bg-slate-950 border border-slate-800 rounded-xl p-3 text-white focus:ring-2 focus:ring-emerald-500"
              />
            </div>

            <div>
              <label className="font-medium text-slate-400 block mb-1">Current Offer / Base Anchor</label>
              <input
                type="text"
                value={currentOffer}
                onChange={(e) => setCurrentOffer(e.target.value)}
                placeholder="e.g. $180,000 base + equity"
                className="w-full bg-slate-950 border border-slate-800 rounded-xl p-3 text-white focus:ring-2 focus:ring-emerald-500"
              />
            </div>

            <button
              onClick={handleCalculate}
              disabled={isCalculating}
              className="w-full py-3.5 rounded-xl bg-gradient-to-r from-emerald-600 to-teal-500 hover:from-emerald-500 hover:to-teal-400 text-white font-bold text-xs shadow-lg shadow-emerald-600/20 transition cursor-pointer flex items-center justify-center space-x-2"
            >
              {isCalculating ? (
                <>
                  <Bot className="w-4 h-4 animate-spin text-emerald-300" />
                  <span>Calculating Market Benchmarks...</span>
                </>
              ) : (
                <>
                  <Sparkles className="w-4 h-4 text-emerald-300" />
                  <span>Generate Negotiation Strategy</span>
                </>
              )}
            </button>
          </div>
        </div>

        {/* Right Column: Market Range & Scripts (Col 6-12) */}
        <div className="lg:col-span-7 space-y-6">
          {advisorResult ? (
            <div className="space-y-6 animate-fadeIn">
              
              {/* Percentile Distribution Card */}
              <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 shadow-xl space-y-4">
                <div className="flex items-center justify-between border-b border-slate-800 pb-3">
                  <h3 className="font-bold text-white text-base">2026 Market Compensation Ranges</h3>
                  <span className="text-xs font-bold text-emerald-400 bg-emerald-500/10 border border-emerald-500/20 px-2.5 py-1 rounded-md">
                    Leverage Score: {advisorResult.leverageScore}/100
                  </span>
                </div>

                <div className="grid grid-cols-4 gap-2 text-center">
                  <div className="bg-slate-950 p-3 rounded-xl border border-slate-800">
                    <span className="text-[10px] text-slate-400 block font-semibold">25th Percentile</span>
                    <span className="text-sm font-bold text-slate-200 mt-1 block">
                      ${advisorResult.marketRanges.p25.toLocaleString()}
                    </span>
                  </div>

                  <div className="bg-slate-950 p-3 rounded-xl border border-slate-800">
                    <span className="text-[10px] text-slate-400 block font-semibold">50th (Median)</span>
                    <span className="text-sm font-bold text-cyan-400 mt-1 block">
                      ${advisorResult.marketRanges.p50.toLocaleString()}
                    </span>
                  </div>

                  <div className="bg-slate-950 p-3 rounded-xl border border-slate-800">
                    <span className="text-[10px] text-slate-400 block font-semibold">75th Percentile</span>
                    <span className="text-sm font-bold text-emerald-400 mt-1 block">
                      ${advisorResult.marketRanges.p75.toLocaleString()}
                    </span>
                  </div>

                  <div className="bg-slate-950 p-3 rounded-xl border border-slate-800">
                    <span className="text-[10px] text-slate-400 block font-semibold">90th (Top Tier)</span>
                    <span className="text-sm font-bold text-violet-400 mt-1 block">
                      ${advisorResult.marketRanges.p90.toLocaleString()}
                    </span>
                  </div>
                </div>

                {advisorResult.strategicAdvice?.length > 0 && (
                  <div className="space-y-2 pt-2 text-xs">
                    <span className="font-bold text-slate-300 block">💡 Strategic Leverage Guidance:</span>
                    <ul className="list-disc pl-5 space-y-1 text-slate-300">
                      {advisorResult.strategicAdvice.map((adv, i) => <li key={i}>{adv}</li>)}
                    </ul>
                  </div>
                )}
              </div>

              {/* Counter-Offer Scripts */}
              <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 shadow-xl space-y-4">
                <h3 className="font-bold text-white text-base flex items-center space-x-2">
                  <MessageSquare className="w-5 h-5 text-cyan-400" />
                  <span>Tailored Counter-Offer Scripts</span>
                </h3>

                <div className="space-y-4">
                  {advisorResult.negotiationScripts.map((sc, idx) => (
                    <div key={idx} className="bg-slate-950 border border-slate-800 rounded-xl p-4 space-y-3">
                      <div className="flex items-center justify-between border-b border-slate-800/80 pb-2">
                        <span className="font-bold text-xs text-indigo-400">{sc.scenario}</span>
                        <div className="flex items-center space-x-2">
                          <span className="text-[10px] bg-slate-900 border border-slate-800 px-2 py-0.5 rounded text-slate-400">
                            {sc.channel}
                          </span>
                          <button
                            onClick={() => handleCopyScript(sc.script, idx)}
                            className="flex items-center space-x-1 text-[11px] px-2.5 py-1 bg-emerald-500/20 text-emerald-300 rounded border border-emerald-500/30 font-semibold cursor-pointer"
                          >
                            {copiedIndex === idx ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
                            <span>{copiedIndex === idx ? 'Copied' : 'Copy Script'}</span>
                          </button>
                        </div>
                      </div>

                      <p className="text-xs text-slate-200 font-mono leading-relaxed bg-slate-900 p-3 rounded-lg border border-slate-800/80">
                        "{sc.script}"
                      </p>

                      <p className="text-[11px] text-slate-400">
                        ⚡ <strong>Pro Tip:</strong> {sc.proTips}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Objection Handler Matrix */}
              {advisorResult.objectionHandlers?.length > 0 && (
                <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 shadow-xl space-y-4">
                  <h3 className="font-bold text-white text-base flex items-center space-x-2">
                    <ShieldAlert className="w-5 h-5 text-amber-400" />
                    <span>Recruiter Objection Coach</span>
                  </h3>

                  <div className="space-y-3">
                    {advisorResult.objectionHandlers.map((obj, i) => (
                      <div key={i} className="bg-slate-950 border border-slate-800 rounded-xl p-3.5 text-xs space-y-1">
                        <span className="font-bold text-amber-400 block">If Recruiter Says: "{obj.objection}"</span>
                        <p className="text-slate-200">✅ <strong>Respond with:</strong> "{obj.recommendedResponse}"</p>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          ) : (
            <div className="bg-slate-900 border border-slate-800 rounded-2xl p-12 text-center space-y-3">
              <DollarSign className="w-12 h-12 text-slate-600 mx-auto" />
              <p className="text-xs text-slate-400">
                Click "Generate Negotiation Strategy" to view 2026 market benchmarks and counter-offer email scripts.
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
