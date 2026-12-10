import React, { useState } from 'react';
import { 
  Mail, 
  Sparkles, 
  Copy, 
  Check, 
  Printer, 
  Building2, 
  Briefcase, 
  Sliders, 
  FileText,
  RotateCcw,
  Bot
} from 'lucide-react';
import { CoverLetterOptions, ResumeData } from '../types';

interface CoverLetterGeneratorProps {
  resumeData: ResumeData;
  jobDescription: string;
  onGenerateCoverLetter: (options: CoverLetterOptions) => Promise<any>;
}

export const CoverLetterGenerator: React.FC<CoverLetterGeneratorProps> = ({
  resumeData,
  jobDescription,
  onGenerateCoverLetter,
}) => {
  const [jobTitle, setJobTitle] = useState('Staff / Lead Full Stack Engineer - AI Platform');
  const [companyName, setCompanyName] = useState('Lumina AI Technologies');
  const [tone, setTone] = useState<CoverLetterOptions['tone']>('Professional');
  const [selectedFocus, setSelectedFocus] = useState<string[]>(['Technical Leadership', 'LLM & AI Integration', 'Cloud Architecture']);
  const [customInstructions, setCustomInstructions] = useState('');
  
  const [generatedLetter, setGeneratedLetter] = useState<any | null>(null);
  const [isGenerating, setIsGenerating] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);

  const focusOptions = [
    'Technical Leadership',
    'LLM & AI Integration',
    'Cloud Architecture',
    'Performance Optimization',
    'Startup Growth & Execution',
    'Cross-functional Mentorship'
  ];

  const toggleFocus = (item: string) => {
    setSelectedFocus(prev => 
      prev.includes(item) ? prev.filter(i => i !== item) : [...prev, item]
    );
  };

  const handleGenerate = async () => {
    setIsGenerating(true);
    setError(null);
    try {
      const result = await onGenerateCoverLetter({
        jobTitle,
        companyName,
        jobDescription,
        tone,
        focusAreas: selectedFocus,
        customInstructions
      });
      setGeneratedLetter(result);
    } catch (e: any) {
      console.error(e);
      setError(e.message || 'Failed to generate cover letter. Please try again.');
    } finally {
      setIsGenerating(false);
    }
  };

  const handleCopy = () => {
    if (!generatedLetter) return;
    const fullContent = `${generatedLetter.subjectLine}\n\n${generatedLetter.salutation}\n\n${generatedLetter.openingParagraph}\n\n${generatedLetter.bodyParagraph1}\n\n${generatedLetter.bodyParagraph2}\n\n${generatedLetter.closingParagraph}\n\nSincerely,\n${resumeData.personalInfo.fullName}`;
    navigator.clipboard.writeText(fullContent);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="space-y-6">
      
      {/* Top Banner */}
      <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 sm:p-8 shadow-xl">
        <div className="max-w-3xl space-y-2">
          <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-indigo-500/10 border border-indigo-500/20 text-indigo-300 text-xs font-semibold">
            <Mail className="w-3.5 h-3.5 text-cyan-400" />
            <span>AI Automated Tailoring</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-white">
            Tailored Cover Letter Generator
          </h1>
          <p className="text-sm text-slate-300">
            Automatically aligns your top resume achievements with the specific requirements and mission of your target company.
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
        
        {/* Left Column: Input Form (Col 1-5) */}
        <div className="lg:col-span-5 bg-slate-900 border border-slate-800 rounded-2xl p-5 sm:p-6 space-y-5 shadow-xl">
          <h2 className="text-base font-bold text-white flex items-center space-x-2">
            <Sliders className="w-4 h-4 text-indigo-400" />
            <span>Target Company & Tone Setup</span>
          </h2>

          <div className="space-y-4">
            <div>
              <label className="text-xs font-medium text-slate-400 block mb-1">Target Job Title</label>
              <input
                type="text"
                value={jobTitle}
                onChange={(e) => setJobTitle(e.target.value)}
                className="w-full bg-slate-950 border border-slate-800 rounded-xl p-3 text-xs text-white focus:ring-2 focus:ring-indigo-500"
              />
            </div>

            <div>
              <label className="text-xs font-medium text-slate-400 block mb-1">Company Name</label>
              <input
                type="text"
                value={companyName}
                onChange={(e) => setCompanyName(e.target.value)}
                className="w-full bg-slate-950 border border-slate-800 rounded-xl p-3 text-xs text-white focus:ring-2 focus:ring-indigo-500"
              />
            </div>

            <div>
              <label className="text-xs font-medium text-slate-400 block mb-1">Desired Tone</label>
              <div className="grid grid-cols-2 gap-2">
                {(['Professional', 'Enthusiastic', 'Executive', 'Direct & Concise'] as const).map(t => (
                  <button
                    key={t}
                    type="button"
                    onClick={() => setTone(t)}
                    className={`p-2.5 rounded-xl border text-xs font-semibold text-center transition cursor-pointer ${
                      tone === t
                        ? 'bg-indigo-600/30 border-indigo-500 text-indigo-200'
                        : 'bg-slate-950 border-slate-800 text-slate-400 hover:text-slate-200'
                    }`}
                  >
                    {t}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <label className="text-xs font-medium text-slate-400 block mb-1.5">Key Focus Highlights</label>
              <div className="flex flex-wrap gap-1.5">
                {focusOptions.map((item) => {
                  const isSelected = selectedFocus.includes(item);
                  return (
                    <button
                      key={item}
                      type="button"
                      onClick={() => toggleFocus(item)}
                      className={`text-xs px-2.5 py-1 rounded-lg border font-medium transition cursor-pointer ${
                        isSelected
                          ? 'bg-cyan-500/20 border-cyan-500/40 text-cyan-300'
                          : 'bg-slate-950 border-slate-800 text-slate-400 hover:text-slate-200'
                      }`}
                    >
                      {item}
                    </button>
                  );
                })}
              </div>
            </div>

            <div>
              <label className="text-xs font-medium text-slate-400 block mb-1">Custom Notes / Hiring Manager Name</label>
              <input
                type="text"
                value={customInstructions}
                onChange={(e) => setCustomInstructions(e.target.value)}
                placeholder="e.g. Address to Hiring Team, emphasize remote scalability experience..."
                className="w-full bg-slate-950 border border-slate-800 rounded-xl p-3 text-xs text-white"
              />
            </div>

            <button
              onClick={handleGenerate}
              disabled={isGenerating}
              className="w-full py-3.5 rounded-xl bg-gradient-to-r from-indigo-600 to-cyan-500 hover:from-indigo-500 hover:to-cyan-400 text-white font-bold text-xs shadow-lg shadow-indigo-600/20 transition cursor-pointer flex items-center justify-center space-x-2"
            >
              {isGenerating ? (
                <>
                  <Bot className="w-4 h-4 animate-spin text-cyan-300" />
                  <span>Drafting Tailored Cover Letter...</span>
                </>
              ) : (
                <>
                  <Sparkles className="w-4 h-4 text-cyan-300" />
                  <span>Generate Custom Cover Letter</span>
                </>
              )}
            </button>
          </div>
        </div>

        {/* Right Column: Letter View & Editor (Col 6-12) */}
        <div className="lg:col-span-7 bg-slate-900 border border-slate-800 rounded-2xl p-6 shadow-xl space-y-4">
          
          <div className="flex items-center justify-between border-b border-slate-800 pb-3">
            <h2 className="text-base font-bold text-white flex items-center space-x-2">
              <FileText className="w-4 h-4 text-cyan-400" />
              <span>Generated Document Preview</span>
            </h2>

            {generatedLetter && (
              <div className="flex items-center space-x-2">
                <button
                  onClick={handleCopy}
                  className="flex items-center space-x-1 px-3 py-1.5 bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-semibold rounded-lg border border-slate-700 transition cursor-pointer"
                >
                  {copied ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
                  <span>{copied ? 'Copied' : 'Copy'}</span>
                </button>

                <button
                  onClick={handlePrint}
                  className="flex items-center space-x-1 px-3 py-1.5 bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-semibold rounded-lg shadow transition cursor-pointer"
                >
                  <Printer className="w-3.5 h-3.5" />
                  <span>Print</span>
                </button>
              </div>
            )}
          </div>

          {generatedLetter ? (
            <div className="bg-slate-950 border border-slate-800/80 rounded-xl p-6 space-y-4 text-xs text-slate-200 leading-relaxed font-sans shadow-inner print:bg-white print:text-black print:p-0">
              
              <div className="border-b border-slate-800 pb-2">
                <span className="text-indigo-400 font-bold block">Subject: {generatedLetter.subjectLine}</span>
              </div>

              <p className="font-semibold text-slate-100">{generatedLetter.salutation}</p>
              
              <p>{generatedLetter.openingParagraph}</p>
              <p>{generatedLetter.bodyParagraph1}</p>
              <p>{generatedLetter.bodyParagraph2}</p>
              <p>{generatedLetter.closingParagraph}</p>

              <div className="pt-2">
                <p>Sincerely,</p>
                <p className="font-bold text-white mt-1">{resumeData.personalInfo.fullName}</p>
                <p className="text-slate-400 text-[11px]">{resumeData.personalInfo.email} • {resumeData.personalInfo.phone}</p>
              </div>

              {generatedLetter.keyHighlightsUsed?.length > 0 && (
                <div className="mt-6 pt-4 border-t border-slate-800 text-[11px] text-slate-400">
                  <span className="font-semibold text-cyan-400 block mb-1">Key Strengths Highlighted:</span>
                  <div className="flex flex-wrap gap-1">
                    {generatedLetter.keyHighlightsUsed.map((h: string, i: number) => (
                      <span key={i} className="bg-slate-900 border border-slate-800 px-2 py-0.5 rounded text-slate-300">
                        • {h}
                      </span>
                    ))}
                  </div>
                </div>
              )}
            </div>
          ) : (
            <div className="py-20 text-center space-y-3 bg-slate-950/50 rounded-xl border border-dashed border-slate-800">
              <Mail className="w-10 h-10 text-slate-600 mx-auto" />
              <p className="text-xs text-slate-400">
                Click "Generate Custom Cover Letter" to draft an executive tailored application letter.
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
