export interface WorkExperience {
  id: string;
  company: string;
  position: string;
  location?: string;
  startDate: string;
  endDate: string;
  current: boolean;
  highlights: string[];
}

export interface Education {
  id: string;
  institution: string;
  degree: string;
  fieldOfStudy: string;
  startDate: string;
  endDate: string;
  gpa?: string;
  honors?: string;
}

export interface Project {
  id: string;
  name: string;
  description: string;
  technologies: string[];
  link?: string;
  highlights: string[];
}

export interface Certification {
  id: string;
  name: string;
  issuer: string;
  date: string;
  credentialId?: string;
}

export interface SkillCategory {
  category: string;
  skills: string[];
}

export interface ResumeData {
  personalInfo: {
    fullName: string;
    email: string;
    phone: string;
    location: string;
    website?: string;
    linkedin?: string;
    github?: string;
    summary: string;
  };
  workExperience: WorkExperience[];
  education: Education[];
  skills: SkillCategory[];
  projects: Project[];
  certifications: Certification[];
}

export interface ATSSectionAnalysis {
  sectionName: string;
  score: number; // 0 - 100
  status: 'excellent' | 'good' | 'needs_improvement' | 'critical';
  feedback: string;
  issues: string[];
  quickFixes: string[];
}

export interface KeywordAnalysis {
  keyword: string;
  category: 'hard_skill' | 'soft_skill' | 'tool' | 'certification' | 'domain';
  foundInResume: boolean;
  importance: 'high' | 'medium' | 'low';
  frequencyInJD: number;
}

export interface ATSAnalysisResult {
  overallScore: number;
  subScores: {
    keywordMatch: number;
    formattingParsability: number;
    quantifiableImpact: number;
    actionVerbStrength: number;
    relevanceAndTone: number;
  };
  executiveSummary: string;
  matchRating: 'Strong Match' | 'Moderate Match' | 'Low Match' | 'Requires Major Revision';
  hardSkillsFound: string[];
  hardSkillsMissing: string[];
  softSkillsFound: string[];
  softSkillsMissing: string[];
  overusedBuzzwords: string[];
  sectionAudits: ATSSectionAnalysis[];
  topPriorityFixes: string[];
  suggestedBulletFixes: Array<{
    original: string;
    improved: string;
    reason: string;
  }>;
}

export interface CoverLetterOptions {
  jobTitle: string;
  companyName: string;
  jobDescription: string;
  tone: 'Professional' | 'Enthusiastic' | 'Executive' | 'Direct & Concise';
  focusAreas: string[];
  customInstructions?: string;
}

export interface SkillGapResult {
  targetRole: string;
  matchPercentage: number;
  readinessLevel: 'Ready for Interview' | 'Minor Gap (1-2 weeks)' | 'Moderate Gap (1-2 months)' | 'Significant Gap';
  masteredSkills: string[];
  criticalGaps: Array<{
    skill: string;
    category: 'Technical' | 'Tool/Framework' | 'Domain Knowledge' | 'Soft Skill';
    impactOnRole: 'High' | 'Medium';
    recommendation: string;
  }>;
  learningRoadmap: Array<{
    phase: string;
    timeframe: string;
    focus: string;
    suggestedProjectsOrCourses: string[];
  }>;
}

export interface SalaryAdvisorResult {
  targetRole: string;
  location: string;
  experienceLevel: string;
  leverageScore: number; // 0-100
  marketRanges: {
    p25: number;
    p50: number;
    p75: number;
    p90: number;
    currency: string;
  };
  strategicAdvice: string[];
  negotiationScripts: Array<{
    scenario: string;
    channel: 'Email' | 'Verbal/Phone';
    script: string;
    proTips: string;
  }>;
  objectionHandlers: Array<{
    objection: string;
    recommendedResponse: string;
  }>;
}

export interface InterviewQuestion {
  id: string;
  question: string;
  category: 'Behavioral' | 'Technical' | 'Situational' | 'Culture Fit' | 'Leadership';
  difficulty: 'Medium' | 'Hard' | 'Expert';
  hint: string;
  expectedKeyPoints: string[];
}

export interface InterviewEvaluation {
  score: number; // 0-100
  starBreakdown: {
    situation: string;
    task: string;
    action: string;
    result: string;
  };
  strengths: string[];
  areasToImprove: string[];
  improvedSampleAnswer: string;
  confidenceToneFeedback: string;
}

export interface InterviewTurn {
  question: InterviewQuestion;
  userAnswer: string;
  evaluation?: InterviewEvaluation;
}

export interface LinkedInOptimization {
  headlineOptions: string[];
  aboutSection: string;
  recruiterKeywords: string[];
  profileStrengths: string[];
  suggestedImprovements: string[];
}

export type ActiveTab = 
  | 'ats_analyzer'
  | 'resume_builder'
  | 'cover_letter'
  | 'skill_gap'
  | 'salary_advisor'
  | 'mock_interview'
  | 'linkedin_tools';
