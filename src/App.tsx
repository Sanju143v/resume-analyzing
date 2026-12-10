import React, { useState, useEffect } from 'react';
import { Navbar } from './components/Navbar';
import { ATSAnalyzer } from './components/ATSAnalyzer';
import { ResumeBuilder } from './components/ResumeBuilder';
import { CoverLetterGenerator } from './components/CoverLetterGenerator';
import { SkillGapAnalysis } from './components/SkillGapAnalysis';
import { SalaryNegotiation } from './components/SalaryNegotiation';
import { MockInterview } from './components/MockInterview';
import { LinkedInOptimizer } from './components/LinkedInOptimizer';

import { ActiveTab, ATSAnalysisResult, ResumeData, CoverLetterOptions } from './types';
import { SAMPLE_RESUME_DATA, SAMPLE_JOB_DESCRIPTION, SAMPLE_RESUME_TEXT } from './data/sampleResume';

export default function App() {
  const [activeTab, setActiveTab] = useState<ActiveTab>('ats_analyzer');
  const [resumeText, setResumeText] = useState<string>(SAMPLE_RESUME_TEXT);
  const [jobDescription, setJobDescription] = useState<string>(SAMPLE_JOB_DESCRIPTION);
  const [resumeData, setResumeData] = useState<ResumeData>(SAMPLE_RESUME_DATA);

  const [analysisResult, setAnalysisResult] = useState<ATSAnalysisResult | null>(null);
  const [isAnalyzing, setIsAnalyzing] = useState<boolean>(false);
  const [notification, setNotification] = useState<{ message: string; type: 'success' | 'info' | 'error' } | null>(null);

  const showNotification = (message: string, type: 'success' | 'info' | 'error' = 'info') => {
    setNotification({ message, type });
    setTimeout(() => setNotification(null), 3500);
  };

  const handleLoadSampleData = () => {
    setResumeData(SAMPLE_RESUME_DATA);
    setResumeText(SAMPLE_RESUME_TEXT);
    setJobDescription(SAMPLE_JOB_DESCRIPTION);
    showNotification('Loaded demo resume & target job description!', 'success');
  };

  // 1. Analyze ATS Score
  const handleAnalyzeATS = async (pdfBase64?: string) => {
    setIsAnalyzing(true);
    try {
      const response = await fetch('/api/analyze-ats', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          resumeText: pdfBase64 ? '' : resumeText,
          jobDescription,
          pdfBase64
        })
      });

      if (!response.ok) {
        const err = await response.json();
        throw new Error(err.error || 'Failed to analyze ATS score.');
      }

      const data: ATSAnalysisResult = await response.json();
      setAnalysisResult(data);
      showNotification(`ATS Audit Complete! Score: ${data.overallScore}/100 (${data.matchRating})`, 'success');
    } catch (err: any) {
      console.error(err);
      showNotification(err.message || 'Error running ATS analysis.', 'error');
    } finally {
      setIsAnalyzing(false);
    }
  };

  // 2. Enhance Wording API
  const handleEnhanceWording = async (text: string, context?: string) => {
    const response = await fetch('/api/enhance-wording', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ text, context, targetRole: resumeData.workExperience[0]?.position })
    });
    const data = await response.json();
    return data.improvedVersions || [];
  };

  // 3. Generate Cover Letter API
  const handleGenerateCoverLetter = async (options: CoverLetterOptions) => {
    const response = await fetch('/api/generate-cover-letter', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        resumeData,
        coverLetterOptions: options
      })
    });
    if (!response.ok) throw new Error('Failed to generate cover letter.');
    return response.json();
  };

  // 4. Skill Gap API
  const handleAnalyzeSkillGap = async () => {
    const response = await fetch('/api/skill-gap', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        resumeText,
        jobDescription,
        targetRole: resumeData.workExperience[0]?.position
      })
    });
    if (!response.ok) throw new Error('Failed to analyze skill gap.');
    return response.json();
  };

  // 5. Salary Advisor API
  const handleCalculateSalaryStrategy = async (params: { jobTitle: string; location: string; experienceLevel: string; currentOffer?: string }) => {
    const response = await fetch('/api/salary-advisor', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        ...params,
        resumeSummary: resumeData.personalInfo.summary
      })
    });
    if (!response.ok) throw new Error('Failed to calculate salary strategy.');
    return response.json();
  };

  // 6. Mock Interview Questions API
  const handleGenerateInterviewQuestions = async () => {
    const response = await fetch('/api/mock-interview/generate-questions', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        jobTitle: resumeData.workExperience[0]?.position || 'Software Engineer',
        jobDescription,
        resumeText
      })
    });
    if (!response.ok) throw new Error('Failed to generate interview questions.');
    const data = await response.json();
    return data.questions || [];
  };

  // 7. Mock Interview Evaluate API
  const handleEvaluateInterviewAnswer = async (question: any, userAnswer: string) => {
    const response = await fetch('/api/mock-interview/evaluate', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        question,
        userAnswer,
        jobDescription
      })
    });
    if (!response.ok) throw new Error('Failed to evaluate answer.');
    return response.json();
  };

  // 8. LinkedIn Optimize API
  const handleOptimizeLinkedIn = async (targetRole: string) => {
    const response = await fetch('/api/linkedin-optimize', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        resumeText,
        targetRole
      })
    });
    if (!response.ok) throw new Error('Failed to optimize LinkedIn profile.');
    return response.json();
  };

  // Handlers for applying ATS suggestions directly to resume builder
  const handleApplyBulletFix = (original: string, improved: string) => {
    setResumeData(prev => ({
      ...prev,
      workExperience: prev.workExperience.map(exp => ({
        ...exp,
        highlights: exp.highlights.map(hl => hl === original ? improved : hl)
      }))
    }));
    showNotification('Applied improved bullet point to Resume Builder!', 'success');
  };

  const handleAddSkillToResume = (skill: string) => {
    setResumeData(prev => {
      const skillsCopy = [...prev.skills];
      if (skillsCopy.length > 0) {
        skillsCopy[0] = {
          ...skillsCopy[0],
          skills: [...skillsCopy[0].skills, skill]
        };
      }
      return { ...prev, skills: skillsCopy };
    });
    showNotification(`Added "${skill}" to your resume skills!`, 'success');
  };

  return (
    <div className="min-h-screen bg-[#09090b] text-slate-100 font-sans selection:bg-blue-500/30 selection:text-blue-200">
      
      {/* Toast Notification */}
      {notification && (
        <div className={`fixed bottom-6 right-6 z-50 px-4 py-3 rounded-xl shadow-2xl border text-xs font-bold transition-all animate-bounce ${
          notification.type === 'success' ? 'bg-emerald-950 border-emerald-500/50 text-emerald-200' :
          notification.type === 'error' ? 'bg-rose-950 border-rose-500/50 text-rose-200' :
          'bg-indigo-950 border-indigo-500/50 text-indigo-200'
        }`}>
          {notification.message}
        </div>
      )}

      {/* Main Navbar */}
      <Navbar
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        onLoadSampleData={handleLoadSampleData}
        isAnalyzing={isAnalyzing}
      />

      {/* Main Container */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {activeTab === 'ats_analyzer' && (
          <ATSAnalyzer
            resumeText={resumeText}
            setResumeText={setResumeText}
            jobDescription={jobDescription}
            setJobDescription={setJobDescription}
            analysisResult={analysisResult}
            isAnalyzing={isAnalyzing}
            onAnalyze={handleAnalyzeATS}
            onApplyBulletFix={handleApplyBulletFix}
            onAddSkillToResume={handleAddSkillToResume}
            resumeData={resumeData}
          />
        )}

        {activeTab === 'resume_builder' && (
          <ResumeBuilder
            resumeData={resumeData}
            setResumeData={setResumeData}
            onEnhanceWording={handleEnhanceWording}
          />
        )}

        {activeTab === 'cover_letter' && (
          <CoverLetterGenerator
            resumeData={resumeData}
            jobDescription={jobDescription}
            onGenerateCoverLetter={handleGenerateCoverLetter}
          />
        )}

        {activeTab === 'skill_gap' && (
          <SkillGapAnalysis
            resumeText={resumeText}
            jobDescription={jobDescription}
            onAnalyzeSkillGap={handleAnalyzeSkillGap}
          />
        )}

        {activeTab === 'salary_advisor' && (
          <SalaryNegotiation
            onCalculateSalaryStrategy={handleCalculateSalaryStrategy}
          />
        )}

        {activeTab === 'mock_interview' && (
          <MockInterview
            jobTitle={resumeData.workExperience[0]?.position || 'Software Engineer'}
            jobDescription={jobDescription}
            resumeText={resumeText}
            onGenerateQuestions={handleGenerateInterviewQuestions}
            onEvaluateAnswer={handleEvaluateInterviewAnswer}
          />
        )}

        {activeTab === 'linkedin_tools' && (
          <LinkedInOptimizer
            resumeText={resumeText}
            jobDescription={jobDescription}
            onOptimizeLinkedIn={handleOptimizeLinkedIn}
          />
        )}
      </main>

      {/* Footer */}
      <footer className="border-t border-slate-800/80 bg-[#070a12] py-6 text-center text-xs text-slate-500">
        <div className="max-w-7xl mx-auto px-4">
          <p>© 2026 ResuMatch AI — Enterprise ATS Resume Intelligence & Career Platform</p>
        </div>
      </footer>
    </div>
  );
}
