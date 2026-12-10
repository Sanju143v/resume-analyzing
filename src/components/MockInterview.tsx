import React, { useState } from 'react';
import { 
  MessageSquare, 
  Sparkles, 
  Volume2, 
  Mic, 
  Send, 
  CheckCircle2, 
  AlertCircle, 
  Star, 
  ChevronRight, 
  RotateCcw,
  Bot
} from 'lucide-react';
import { InterviewQuestion, InterviewEvaluation, InterviewTurn } from '../types';

interface MockInterviewProps {
  jobTitle: string;
  jobDescription: string;
  resumeText: string;
  onGenerateQuestions: () => Promise<InterviewQuestion[]>;
  onEvaluateAnswer: (question: InterviewQuestion, userAnswer: string) => Promise<InterviewEvaluation>;
}

export const MockInterview: React.FC<MockInterviewProps> = ({
  jobTitle,
  jobDescription,
  resumeText,
  onGenerateQuestions,
  onEvaluateAnswer,
}) => {
  const [questions, setQuestions] = useState<InterviewQuestion[]>([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [userAnswer, setUserAnswer] = useState('');
  const [turns, setTurns] = useState<InterviewTurn[]>([]);
  
  const [isGenerating, setIsGenerating] = useState(false);
  const [isEvaluating, setIsEvaluating] = useState(false);
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleStartInterview = async () => {
    setIsGenerating(true);
    setError(null);
    setTurns([]);
    setCurrentIndex(0);
    setUserAnswer('');
    try {
      const qList = await onGenerateQuestions();
      setQuestions(qList);
    } catch (e: any) {
      console.error(e);
      setError(e.message || 'Failed to generate interview questions. Please try again.');
    } finally {
      setIsGenerating(false);
    }
  };

  const handleSpeakQuestion = (text: string) => {
    if ('speechSynthesis' in window) {
      window.speechSynthesis.cancel();
      const utterance = new SpeechSynthesisUtterance(text);
      utterance.rate = 1.0;
      utterance.pitch = 1.0;
      utterance.onstart = () => setIsSpeaking(true);
      utterance.onend = () => setIsSpeaking(false);
      utterance.onerror = () => setIsSpeaking(false);
      window.speechSynthesis.speak(utterance);
    }
  };

  const currentQ = questions[currentIndex];

  const handleSubmitAnswer = async () => {
    if (!currentQ || !userAnswer.trim()) return;

    setIsEvaluating(true);
    setError(null);
    try {
      const evalResult = await onEvaluateAnswer(currentQ, userAnswer);
      
      const newTurn: InterviewTurn = {
        question: currentQ,
        userAnswer,
        evaluation: evalResult
      };

      setTurns(prev => [...prev, newTurn]);
      setUserAnswer('');
      if (currentIndex < questions.length - 1) {
        setCurrentIndex(prev => prev + 1);
      }
    } catch (e: any) {
      console.error(e);
      setError(e.message || 'Failed to evaluate answer. Please try again.');
    } finally {
      setIsEvaluating(false);
    }
  };

  return (
    <div className="space-y-6">

      {error && (
        <div className="bg-rose-950/80 border border-rose-500/50 rounded-xl p-4 text-xs font-semibold text-rose-200 flex items-center justify-between">
          <span>{error}</span>
          <button onClick={() => setError(null)} className="text-rose-400 hover:text-white">✕</button>
        </div>
      )}
      
      {/* Hero Header */}
      <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 sm:p-8 shadow-xl">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div className="max-w-2xl space-y-2">
            <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-violet-500/10 border border-violet-500/20 text-violet-300 text-xs font-semibold">
              <MessageSquare className="w-3.5 h-3.5 text-violet-400" />
              <span>AI Behavioral & Technical Interview Simulator</span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-extrabold text-white">
              AI Mock Interview Practice
            </h1>
            <p className="text-sm text-slate-300">
              Practice role-specific interview questions with voice synthesis readout and STAR methodology AI answer evaluation.
            </p>
          </div>

          <button
            onClick={handleStartInterview}
            disabled={isGenerating}
            className="px-6 py-3.5 rounded-xl bg-gradient-to-r from-violet-600 to-indigo-600 hover:from-violet-500 hover:to-indigo-500 text-white font-bold text-xs shadow-lg shadow-violet-600/20 transition cursor-pointer flex items-center space-x-2 whitespace-nowrap"
          >
            {isGenerating ? (
              <>
                <Bot className="w-4 h-4 animate-spin text-violet-300" />
                <span>Generating Tailored Questions...</span>
              </>
            ) : (
              <>
                <Sparkles className="w-4 h-4 text-violet-300" />
                <span>Start Mock Session</span>
              </>
            )}
          </button>
        </div>
      </div>

      {/* Main Session Interface */}
      {questions.length > 0 && currentQ && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          
          {/* Active Question & Answer Box (Col 1-7) */}
          <div className="lg:col-span-7 bg-slate-900 border border-slate-800 rounded-2xl p-6 shadow-xl space-y-5">
            <div className="flex items-center justify-between border-b border-slate-800 pb-3">
              <span className="text-xs font-bold uppercase tracking-wider text-violet-400">
                Question {currentIndex + 1} of {questions.length}
              </span>

              <div className="flex items-center space-x-2">
                <span className="text-[10px] bg-slate-950 border border-slate-800 px-2 py-0.5 rounded font-semibold text-slate-300 uppercase">
                  {currentQ.category}
                </span>
                <span className="text-[10px] bg-indigo-500/10 border border-indigo-500/20 px-2 py-0.5 rounded font-semibold text-indigo-300 uppercase">
                  {currentQ.difficulty}
                </span>
              </div>
            </div>

            {/* Question Text & Readout */}
            <div className="bg-slate-950 border border-slate-800 rounded-xl p-5 space-y-3">
              <div className="flex items-start justify-between gap-3">
                <h2 className="text-base font-bold text-white leading-relaxed">
                  "{currentQ.question}"
                </h2>
                <button
                  onClick={() => handleSpeakQuestion(currentQ.question)}
                  className={`p-2 rounded-lg border transition cursor-pointer ${
                    isSpeaking 
                      ? 'bg-violet-500/20 border-violet-500 text-violet-300 animate-pulse' 
                      : 'bg-slate-900 border-slate-800 text-slate-400 hover:text-white'
                  }`}
                  title="Read question aloud"
                >
                  <Volume2 className="w-4 h-4" />
                </button>
              </div>

              <p className="text-xs text-slate-400 italic">
                💡 <strong>Hint:</strong> {currentQ.hint}
              </p>
            </div>

            {/* Answer Box */}
            <div className="space-y-3">
              <label className="text-xs font-bold text-slate-300 block">Your Response (Use STAR Method):</label>
              <textarea
                rows={6}
                value={userAnswer}
                onChange={(e) => setUserAnswer(e.target.value)}
                placeholder="Describe Situation, Task, Action taken, and Quantifiable Results achieved..."
                className="w-full bg-slate-950 border border-slate-800 rounded-xl p-4 text-xs text-slate-100 placeholder-slate-500 focus:ring-2 focus:ring-violet-500"
              />

              <div className="flex items-center justify-between">
                <span className="text-[11px] text-slate-500">{userAnswer.length} chars</span>
                
                <button
                  onClick={handleSubmitAnswer}
                  disabled={isEvaluating || !userAnswer.trim()}
                  className="px-6 py-2.5 bg-gradient-to-r from-violet-600 to-indigo-600 hover:from-violet-500 hover:to-indigo-500 text-white font-bold text-xs rounded-xl shadow-lg shadow-violet-600/20 transition cursor-pointer flex items-center space-x-2 disabled:opacity-50"
                >
                  {isEvaluating ? (
                    <>
                      <Bot className="w-4 h-4 animate-spin text-violet-300" />
                      <span>Evaluating STAR Response...</span>
                    </>
                  ) : (
                    <>
                      <Send className="w-4 h-4" />
                      <span>Submit Answer for AI Evaluation</span>
                    </>
                  )}
                </button>
              </div>
            </div>
          </div>

          {/* Feedback & Evaluation History (Col 8-12) */}
          <div className="lg:col-span-5 space-y-4">
            <h3 className="font-bold text-white text-base">Completed Response Evaluations</h3>

            {turns.length > 0 ? (
              <div className="space-y-4">
                {turns.map((turn, tIdx) => {
                  const ev = turn.evaluation;
                  return (
                    <div key={tIdx} className="bg-slate-900 border border-slate-800 rounded-2xl p-5 space-y-3 shadow-xl text-xs">
                      <div className="flex items-center justify-between border-b border-slate-800 pb-2">
                        <span className="font-bold text-indigo-400">Q{tIdx + 1}: {turn.question.category}</span>
                        {ev && (
                          <span className="px-2.5 py-0.5 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-300 font-black">
                            Score: {ev.score}/100
                          </span>
                        )}
                      </div>

                      <p className="text-slate-300 italic">"{turn.question.question}"</p>

                      {ev && (
                        <div className="space-y-2 pt-1">
                          <div className="bg-slate-950 p-2.5 rounded-lg border border-slate-800">
                            <span className="font-bold text-cyan-400 block mb-1">STAR Analysis:</span>
                            <p className="text-[11px] text-slate-300"><strong>Action:</strong> {ev.starBreakdown.action}</p>
                            <p className="text-[11px] text-slate-300"><strong>Result:</strong> {ev.starBreakdown.result}</p>
                          </div>

                          <div className="bg-emerald-950/20 p-2.5 rounded-lg border border-emerald-500/20 text-[11px] text-emerald-200">
                            <strong>Strengths:</strong> {ev.strengths.join(", ")}
                          </div>

                          <div className="bg-indigo-950/20 p-2.5 rounded-lg border border-indigo-500/20 text-[11px] text-indigo-200">
                            <strong>Model Answer Tip:</strong> "{ev.improvedSampleAnswer}"
                          </div>
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            ) : (
              <div className="bg-slate-900 border border-slate-800 rounded-2xl p-10 text-center text-xs text-slate-400">
                Submit an answer above to receive real-time STAR evaluation and model response feedback.
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
};
