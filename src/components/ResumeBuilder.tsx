import React, { useState } from 'react';
import { 
  Plus, 
  Trash2, 
  Sparkles, 
  Printer, 
  Download, 
  FileText, 
  Briefcase, 
  GraduationCap, 
  Code, 
  Award, 
  User, 
  ChevronRight,
  Eye,
  Check,
  RotateCcw,
  Bot
} from 'lucide-react';
import { ResumeData, WorkExperience, Education, Project, Certification } from '../types';

interface ResumeBuilderProps {
  resumeData: ResumeData;
  setResumeData: React.Dispatch<React.SetStateAction<ResumeData>>;
  onEnhanceWording: (text: string, context?: string) => Promise<{ label: string; text: string }[]>;
}

export const ResumeBuilder: React.FC<ResumeBuilderProps> = ({
  resumeData,
  setResumeData,
  onEnhanceWording,
}) => {
  const [template, setTemplate] = useState<'modern' | 'tech' | 'minimal' | 'serif'>('modern');
  const [activeEditorTab, setActiveEditorTab] = useState<'personal' | 'experience' | 'skills' | 'education' | 'projects' | 'certifications'>('personal');
  const [enhancingBullet, setEnhancingBullet] = useState<{ expId: string; highlightIdx: number } | null>(null);
  const [enhancedSuggestions, setEnhancedSuggestions] = useState<{ label: string; text: string }[]>([]);
  const [isEnhancing, setIsEnhancing] = useState(false);

  // Personal Info update handler
  const handlePersonalInfoChange = (field: string, val: string) => {
    setResumeData(prev => ({
      ...prev,
      personalInfo: {
        ...prev.personalInfo,
        [field]: val
      }
    }));
  };

  // Work Experience Handlers
  const addWorkExperience = () => {
    const newExp: WorkExperience = {
      id: `exp-${Date.now()}`,
      company: 'New Company',
      position: 'Software Engineer',
      location: 'San Francisco, CA',
      startDate: '2023-01',
      endDate: 'Present',
      current: true,
      highlights: ['Developed high-performance web applications...']
    };
    setResumeData(prev => ({
      ...prev,
      workExperience: [newExp, ...prev.workExperience]
    }));
  };

  const updateWorkExperience = (id: string, field: keyof WorkExperience, val: any) => {
    setResumeData(prev => ({
      ...prev,
      workExperience: prev.workExperience.map(exp => exp.id === id ? { ...exp, [field]: val } : exp)
    }));
  };

  const removeWorkExperience = (id: string) => {
    setResumeData(prev => ({
      ...prev,
      workExperience: prev.workExperience.filter(exp => exp.id !== id)
    }));
  };

  const addHighlight = (expId: string) => {
    setResumeData(prev => ({
      ...prev,
      workExperience: prev.workExperience.map(exp => {
        if (exp.id === expId) {
          return { ...exp, highlights: [...exp.highlights, 'New achievement highlight...'] };
        }
        return exp;
      })
    }));
  };

  const updateHighlight = (expId: string, idx: number, val: string) => {
    setResumeData(prev => ({
      ...prev,
      workExperience: prev.workExperience.map(exp => {
        if (exp.id === expId) {
          const updated = [...exp.highlights];
          updated[idx] = val;
          return { ...exp, highlights: updated };
        }
        return exp;
      })
    }));
  };

  const removeHighlight = (expId: string, idx: number) => {
    setResumeData(prev => ({
      ...prev,
      workExperience: prev.workExperience.map(exp => {
        if (exp.id === expId) {
          return { ...exp, highlights: exp.highlights.filter((_, i) => i !== idx) };
        }
        return exp;
      })
    }));
  };

  // AI Wording Polish Trigger
  const triggerAIEnhance = async (expId: string, idx: number, text: string) => {
    setEnhancingBullet({ expId, highlightIdx: idx });
    setIsEnhancing(true);
    try {
      const suggestions = await onEnhanceWording(text, 'Work Experience Highlight');
      setEnhancedSuggestions(suggestions);
    } catch (e) {
      console.error('Enhance error:', e);
    } finally {
      setIsEnhancing(false);
    }
  };

  const applyEnhancedSuggestion = (text: string) => {
    if (enhancingBullet) {
      updateHighlight(enhancingBullet.expId, enhancingBullet.highlightIdx, text);
    }
    setEnhancingBullet(null);
    setEnhancedSuggestions([]);
  };

  // Education Handlers
  const addEducation = () => {
    const newEdu: Education = {
      id: `edu-${Date.now()}`,
      institution: 'University Name',
      degree: 'Bachelor of Science',
      fieldOfStudy: 'Computer Science',
      startDate: '2018',
      endDate: '2022',
      honors: 'Cum Laude'
    };
    setResumeData(prev => ({
      ...prev,
      education: [newEdu, ...prev.education]
    }));
  };

  const updateEducation = (id: string, field: keyof Education, val: any) => {
    setResumeData(prev => ({
      ...prev,
      education: prev.education.map(edu => edu.id === id ? { ...edu, [field]: val } : edu)
    }));
  };

  const removeEducation = (id: string) => {
    setResumeData(prev => ({
      ...prev,
      education: prev.education.filter(edu => edu.id !== id)
    }));
  };

  // Projects Handlers
  const addProject = () => {
    const newProj: Project = {
      id: `proj-${Date.now()}`,
      name: 'Project Title',
      description: 'Key description of technology architecture and outcomes...',
      technologies: ['React', 'TypeScript', 'Node.js'],
      highlights: ['Achieved 99.9% uptime...']
    };
    setResumeData(prev => ({
      ...prev,
      projects: [newProj, ...(prev.projects || [])]
    }));
  };

  const updateProject = (id: string, field: keyof Project, val: any) => {
    setResumeData(prev => ({
      ...prev,
      projects: (prev.projects || []).map(p => p.id === id ? { ...p, [field]: val } : p)
    }));
  };

  const removeProject = (id: string) => {
    setResumeData(prev => ({
      ...prev,
      projects: (prev.projects || []).filter(p => p.id !== id)
    }));
  };

  // Certifications Handlers
  const addCertification = () => {
    const newCert: Certification = {
      id: `cert-${Date.now()}`,
      name: 'AWS Solutions Architect Associate',
      issuer: 'Amazon Web Services',
      date: '2024'
    };
    setResumeData(prev => ({
      ...prev,
      certifications: [newCert, ...(prev.certifications || [])]
    }));
  };

  const updateCertification = (id: string, field: keyof Certification, val: any) => {
    setResumeData(prev => ({
      ...prev,
      certifications: (prev.certifications || []).map(c => c.id === id ? { ...c, [field]: val } : c)
    }));
  };

  const removeCertification = (id: string) => {
    setResumeData(prev => ({
      ...prev,
      certifications: (prev.certifications || []).filter(c => c.id !== id)
    }));
  };

  // Print Handler
  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="space-y-6">
      
      {/* Header Toolbar */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 bg-slate-900 border border-slate-800 p-5 rounded-2xl shadow-xl">
        <div>
          <h2 className="text-xl font-extrabold text-white flex items-center space-x-2">
            <FileText className="w-5 h-5 text-indigo-400" />
            <span>Interactive Resume Builder</span>
          </h2>
          <p className="text-xs text-slate-400 mt-1">
            Real-time live preview with AI wording enhancement for every experience bullet point.
          </p>
        </div>

        {/* Template Selector & Print */}
        <div className="flex flex-wrap items-center gap-3">
          <div className="flex bg-slate-950 p-1 rounded-xl border border-slate-800 text-xs font-medium">
            {(['modern', 'tech', 'minimal', 'serif'] as const).map(t => (
              <button
                key={t}
                onClick={() => setTemplate(t)}
                className={`px-3 py-1.5 rounded-lg capitalize transition cursor-pointer ${
                  template === t ? 'bg-indigo-600 text-white shadow' : 'text-slate-400 hover:text-slate-200'
                }`}
              >
                {t} Template
              </button>
            ))}
          </div>

          <button
            onClick={handlePrint}
            className="flex items-center space-x-1.5 px-4 py-2 bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-bold rounded-xl shadow-lg shadow-indigo-600/20 transition cursor-pointer"
          >
            <Printer className="w-4 h-4" />
            <span>Print / Save PDF</span>
          </button>
        </div>
      </div>

      {/* Builder Main Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        
        {/* Left Column: Form Editors (Col 1-6) */}
        <div className="lg:col-span-6 bg-slate-900 border border-slate-800 rounded-2xl p-5 sm:p-6 space-y-6 shadow-xl">
          
          {/* Section Sub-Tabs */}
          <div className="flex space-x-1 overflow-x-auto pb-2 border-b border-slate-800 text-xs">
            {[
              { id: 'personal', label: 'Personal', icon: <User className="w-3.5 h-3.5" /> },
              { id: 'experience', label: 'Experience', icon: <Briefcase className="w-3.5 h-3.5" /> },
              { id: 'skills', label: 'Skills', icon: <Code className="w-3.5 h-3.5" /> },
              { id: 'education', label: 'Education', icon: <GraduationCap className="w-3.5 h-3.5" /> },
              { id: 'projects', label: 'Projects', icon: <FileText className="w-3.5 h-3.5" /> },
              { id: 'certifications', label: 'Certs', icon: <Award className="w-3.5 h-3.5" /> },
            ].map(tab => (
              <button
                key={tab.id}
                onClick={() => setActiveEditorTab(tab.id as any)}
                className={`flex items-center space-x-1.5 px-3 py-2 rounded-lg font-semibold whitespace-nowrap transition cursor-pointer ${
                  activeEditorTab === tab.id
                    ? 'bg-indigo-600/30 text-indigo-300 border border-indigo-500/40'
                    : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/40'
                }`}
              >
                {tab.icon}
                <span>{tab.label}</span>
              </button>
            ))}
          </div>

          {/* Tab 1: Personal Info Editor */}
          {activeEditorTab === 'personal' && (
            <div className="space-y-4 animate-fadeIn">
              <h3 className="text-sm font-bold text-slate-200 uppercase tracking-wider">Personal Details & Summary</h3>
              
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="text-[11px] font-medium text-slate-400 block mb-1">Full Name</label>
                  <input
                    type="text"
                    value={resumeData.personalInfo.fullName}
                    onChange={(e) => handlePersonalInfoChange('fullName', e.target.value)}
                    className="w-full bg-slate-950 border border-slate-800 rounded-lg p-2.5 text-xs text-white focus:ring-2 focus:ring-indigo-500"
                  />
                </div>

                <div>
                  <label className="text-[11px] font-medium text-slate-400 block mb-1">Email</label>
                  <input
                    type="email"
                    value={resumeData.personalInfo.email}
                    onChange={(e) => handlePersonalInfoChange('email', e.target.value)}
                    className="w-full bg-slate-950 border border-slate-800 rounded-lg p-2.5 text-xs text-white focus:ring-2 focus:ring-indigo-500"
                  />
                </div>

                <div>
                  <label className="text-[11px] font-medium text-slate-400 block mb-1">Phone</label>
                  <input
                    type="text"
                    value={resumeData.personalInfo.phone}
                    onChange={(e) => handlePersonalInfoChange('phone', e.target.value)}
                    className="w-full bg-slate-950 border border-slate-800 rounded-lg p-2.5 text-xs text-white focus:ring-2 focus:ring-indigo-500"
                  />
                </div>

                <div>
                  <label className="text-[11px] font-medium text-slate-400 block mb-1">Location</label>
                  <input
                    type="text"
                    value={resumeData.personalInfo.location}
                    onChange={(e) => handlePersonalInfoChange('location', e.target.value)}
                    className="w-full bg-slate-950 border border-slate-800 rounded-lg p-2.5 text-xs text-white focus:ring-2 focus:ring-indigo-500"
                  />
                </div>

                <div>
                  <label className="text-[11px] font-medium text-slate-400 block mb-1">LinkedIn Profile</label>
                  <input
                    type="text"
                    value={resumeData.personalInfo.linkedin || ''}
                    onChange={(e) => handlePersonalInfoChange('linkedin', e.target.value)}
                    className="w-full bg-slate-950 border border-slate-800 rounded-lg p-2.5 text-xs text-white focus:ring-2 focus:ring-indigo-500"
                  />
                </div>

                <div>
                  <label className="text-[11px] font-medium text-slate-400 block mb-1">GitHub / Website</label>
                  <input
                    type="text"
                    value={resumeData.personalInfo.github || ''}
                    onChange={(e) => handlePersonalInfoChange('github', e.target.value)}
                    className="w-full bg-slate-950 border border-slate-800 rounded-lg p-2.5 text-xs text-white focus:ring-2 focus:ring-indigo-500"
                  />
                </div>
              </div>

              <div>
                <label className="text-[11px] font-medium text-slate-400 block mb-1">Executive Summary</label>
                <textarea
                  rows={4}
                  value={resumeData.personalInfo.summary}
                  onChange={(e) => handlePersonalInfoChange('summary', e.target.value)}
                  className="w-full bg-slate-950 border border-slate-800 rounded-lg p-3 text-xs text-slate-200 focus:ring-2 focus:ring-indigo-500"
                />
              </div>
            </div>
          )}

          {/* Tab 2: Work Experience Editor */}
          {activeEditorTab === 'experience' && (
            <div className="space-y-6 animate-fadeIn">
              <div className="flex items-center justify-between">
                <h3 className="text-sm font-bold text-slate-200 uppercase tracking-wider">Work Experience</h3>
                <button
                  onClick={addWorkExperience}
                  className="flex items-center space-x-1 text-xs px-3 py-1.5 bg-indigo-600 hover:bg-indigo-500 text-white rounded-lg font-semibold transition cursor-pointer"
                >
                  <Plus className="w-3.5 h-3.5" />
                  <span>Add Role</span>
                </button>
              </div>

              {resumeData.workExperience.map((exp, expIdx) => (
                <div key={exp.id} className="bg-slate-950 border border-slate-800 rounded-xl p-4 space-y-4">
                  <div className="flex items-center justify-between border-b border-slate-800/80 pb-2">
                    <span className="text-xs font-bold text-indigo-400">Position #{expIdx + 1}</span>
                    <button
                      onClick={() => removeWorkExperience(exp.id)}
                      className="text-rose-400 hover:text-rose-300 p-1 transition cursor-pointer"
                      title="Remove Role"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div>
                      <label className="text-[11px] font-medium text-slate-400 block mb-1">Company</label>
                      <input
                        type="text"
                        value={exp.company}
                        onChange={(e) => updateWorkExperience(exp.id, 'company', e.target.value)}
                        className="w-full bg-slate-900 border border-slate-800 rounded-lg p-2 text-xs text-white"
                      />
                    </div>

                    <div>
                      <label className="text-[11px] font-medium text-slate-400 block mb-1">Job Title</label>
                      <input
                        type="text"
                        value={exp.position}
                        onChange={(e) => updateWorkExperience(exp.id, 'position', e.target.value)}
                        className="w-full bg-slate-900 border border-slate-800 rounded-lg p-2 text-xs text-white"
                      />
                    </div>

                    <div>
                      <label className="text-[11px] font-medium text-slate-400 block mb-1">Start Date</label>
                      <input
                        type="text"
                        value={exp.startDate}
                        onChange={(e) => updateWorkExperience(exp.id, 'startDate', e.target.value)}
                        className="w-full bg-slate-900 border border-slate-800 rounded-lg p-2 text-xs text-white"
                      />
                    </div>

                    <div>
                      <label className="text-[11px] font-medium text-slate-400 block mb-1">End Date</label>
                      <input
                        type="text"
                        value={exp.endDate}
                        onChange={(e) => updateWorkExperience(exp.id, 'endDate', e.target.value)}
                        className="w-full bg-slate-900 border border-slate-800 rounded-lg p-2 text-xs text-white"
                      />
                    </div>
                  </div>

                  {/* Highlights Bullet List with AI Magic */}
                  <div className="space-y-2 pt-2">
                    <div className="flex items-center justify-between">
                      <label className="text-[11px] font-bold text-slate-300">Bullet Points & Key Achievements</label>
                      <button
                        onClick={() => addHighlight(exp.id)}
                        className="text-[11px] text-cyan-400 hover:underline flex items-center space-x-1 cursor-pointer"
                      >
                        <Plus className="w-3 h-3" />
                        <span>Add Bullet</span>
                      </button>
                    </div>

                    {exp.highlights.map((hl, hlIdx) => (
                      <div key={hlIdx} className="space-y-1">
                        <div className="flex items-start space-x-2">
                          <textarea
                            rows={2}
                            value={hl}
                            onChange={(e) => updateHighlight(exp.id, hlIdx, e.target.value)}
                            className="flex-1 bg-slate-900 border border-slate-800 rounded-lg p-2 text-xs text-slate-200 focus:ring-1 focus:ring-indigo-500"
                          />
                          <button
                            onClick={() => triggerAIEnhance(exp.id, hlIdx, hl)}
                            className="p-2 rounded-lg bg-cyan-500/10 border border-cyan-500/20 text-cyan-400 hover:bg-cyan-500/20 transition cursor-pointer"
                            title="AI Enhance Wording & Metrics"
                          >
                            <Sparkles className="w-4 h-4" />
                          </button>
                          <button
                            onClick={() => removeHighlight(exp.id, hlIdx)}
                            className="p-2 text-rose-400 hover:text-rose-300 transition cursor-pointer"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* Tab 3: Skills Editor */}
          {activeEditorTab === 'skills' && (
            <div className="space-y-4 animate-fadeIn">
              <h3 className="text-sm font-bold text-slate-200 uppercase tracking-wider">Skill Categories & Keywords</h3>
              
              {resumeData.skills.map((cat, cIdx) => (
                <div key={cIdx} className="bg-slate-950 border border-slate-800 rounded-xl p-4 space-y-3">
                  <div className="flex items-center justify-between">
                    <input
                      type="text"
                      value={cat.category}
                      onChange={(e) => {
                        const newCat = e.target.value;
                        setResumeData(prev => ({
                          ...prev,
                          skills: prev.skills.map((s, idx) => idx === cIdx ? { ...s, category: newCat } : s)
                        }));
                      }}
                      className="bg-slate-900 font-bold text-indigo-400 text-xs px-2.5 py-1 rounded border border-slate-800"
                    />
                  </div>

                  <div>
                    <label className="text-[11px] font-medium text-slate-400 block mb-1">Skills (comma separated)</label>
                    <input
                      type="text"
                      value={cat.skills.join(', ')}
                      onChange={(e) => {
                        const skillList = e.target.value.split(',').map(s => s.trim()).filter(Boolean);
                        setResumeData(prev => ({
                          ...prev,
                          skills: prev.skills.map((s, idx) => idx === cIdx ? { ...s, skills: skillList } : s)
                        }));
                      }}
                      className="w-full bg-slate-900 border border-slate-800 rounded-lg p-2.5 text-xs text-white"
                    />
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* Tab 4: Education Editor */}
          {activeEditorTab === 'education' && (
            <div className="space-y-6 animate-fadeIn">
              <div className="flex items-center justify-between">
                <h3 className="text-sm font-bold text-slate-200 uppercase tracking-wider">Education & Academic Degrees</h3>
                <button
                  onClick={addEducation}
                  className="flex items-center space-x-1 text-xs px-3 py-1.5 bg-indigo-600 hover:bg-indigo-500 text-white rounded-lg font-semibold transition cursor-pointer"
                >
                  <Plus className="w-3.5 h-3.5" />
                  <span>Add Degree</span>
                </button>
              </div>

              {resumeData.education.map((edu, eduIdx) => (
                <div key={edu.id} className="bg-slate-950 border border-slate-800 rounded-xl p-4 space-y-3">
                  <div className="flex items-center justify-between border-b border-slate-800/80 pb-2">
                    <span className="text-xs font-bold text-indigo-400">Education #{eduIdx + 1}</span>
                    <button
                      onClick={() => removeEducation(edu.id)}
                      className="text-rose-400 hover:text-rose-300 p-1 transition cursor-pointer"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div>
                      <label className="text-[11px] font-medium text-slate-400 block mb-1">Degree</label>
                      <input
                        type="text"
                        value={edu.degree}
                        onChange={(e) => updateEducation(edu.id, 'degree', e.target.value)}
                        className="w-full bg-slate-900 border border-slate-800 rounded-lg p-2 text-xs text-white"
                      />
                    </div>

                    <div>
                      <label className="text-[11px] font-medium text-slate-400 block mb-1">Field of Study</label>
                      <input
                        type="text"
                        value={edu.fieldOfStudy}
                        onChange={(e) => updateEducation(edu.id, 'fieldOfStudy', e.target.value)}
                        className="w-full bg-slate-900 border border-slate-800 rounded-lg p-2 text-xs text-white"
                      />
                    </div>

                    <div>
                      <label className="text-[11px] font-medium text-slate-400 block mb-1">Institution</label>
                      <input
                        type="text"
                        value={edu.institution}
                        onChange={(e) => updateEducation(edu.id, 'institution', e.target.value)}
                        className="w-full bg-slate-900 border border-slate-800 rounded-lg p-2 text-xs text-white"
                      />
                    </div>

                    <div>
                      <label className="text-[11px] font-medium text-slate-400 block mb-1">Honors / Distinction</label>
                      <input
                        type="text"
                        value={edu.honors || ''}
                        onChange={(e) => updateEducation(edu.id, 'honors', e.target.value)}
                        placeholder="e.g. Magna Cum Laude"
                        className="w-full bg-slate-900 border border-slate-800 rounded-lg p-2 text-xs text-white"
                      />
                    </div>

                    <div>
                      <label className="text-[11px] font-medium text-slate-400 block mb-1">Start Year</label>
                      <input
                        type="text"
                        value={edu.startDate}
                        onChange={(e) => updateEducation(edu.id, 'startDate', e.target.value)}
                        className="w-full bg-slate-900 border border-slate-800 rounded-lg p-2 text-xs text-white"
                      />
                    </div>

                    <div>
                      <label className="text-[11px] font-medium text-slate-400 block mb-1">End Year</label>
                      <input
                        type="text"
                        value={edu.endDate}
                        onChange={(e) => updateEducation(edu.id, 'endDate', e.target.value)}
                        className="w-full bg-slate-900 border border-slate-800 rounded-lg p-2 text-xs text-white"
                      />
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* Tab 5: Projects Editor */}
          {activeEditorTab === 'projects' && (
            <div className="space-y-6 animate-fadeIn">
              <div className="flex items-center justify-between">
                <h3 className="text-sm font-bold text-slate-200 uppercase tracking-wider">Key Projects & Built Systems</h3>
                <button
                  onClick={addProject}
                  className="flex items-center space-x-1 text-xs px-3 py-1.5 bg-indigo-600 hover:bg-indigo-500 text-white rounded-lg font-semibold transition cursor-pointer"
                >
                  <Plus className="w-3.5 h-3.5" />
                  <span>Add Project</span>
                </button>
              </div>

              {(resumeData.projects || []).map((p, pIdx) => (
                <div key={p.id} className="bg-slate-950 border border-slate-800 rounded-xl p-4 space-y-3">
                  <div className="flex items-center justify-between border-b border-slate-800/80 pb-2">
                    <span className="text-xs font-bold text-indigo-400">Project #{pIdx + 1}</span>
                    <button
                      onClick={() => removeProject(p.id)}
                      className="text-rose-400 hover:text-rose-300 p-1 transition cursor-pointer"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div>
                      <label className="text-[11px] font-medium text-slate-400 block mb-1">Project Name</label>
                      <input
                        type="text"
                        value={p.name}
                        onChange={(e) => updateProject(p.id, 'name', e.target.value)}
                        className="w-full bg-slate-900 border border-slate-800 rounded-lg p-2 text-xs text-white"
                      />
                    </div>

                    <div>
                      <label className="text-[11px] font-medium text-slate-400 block mb-1">Link (Optional)</label>
                      <input
                        type="text"
                        value={p.link || ''}
                        onChange={(e) => updateProject(p.id, 'link', e.target.value)}
                        placeholder="https://..."
                        className="w-full bg-slate-900 border border-slate-800 rounded-lg p-2 text-xs text-white"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="text-[11px] font-medium text-slate-400 block mb-1">Technologies Used (comma separated)</label>
                    <input
                      type="text"
                      value={(p.technologies || []).join(', ')}
                      onChange={(e) => {
                        const techList = e.target.value.split(',').map(t => t.trim()).filter(Boolean);
                        updateProject(p.id, 'technologies', techList);
                      }}
                      className="w-full bg-slate-900 border border-slate-800 rounded-lg p-2 text-xs text-white"
                    />
                  </div>

                  <div>
                    <label className="text-[11px] font-medium text-slate-400 block mb-1">Description & Key Achievement</label>
                    <textarea
                      rows={2}
                      value={p.description}
                      onChange={(e) => updateProject(p.id, 'description', e.target.value)}
                      className="w-full bg-slate-900 border border-slate-800 rounded-lg p-2 text-xs text-white"
                    />
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* Tab 6: Certifications Editor */}
          {activeEditorTab === 'certifications' && (
            <div className="space-y-6 animate-fadeIn">
              <div className="flex items-center justify-between">
                <h3 className="text-sm font-bold text-slate-200 uppercase tracking-wider">Certifications & Credentials</h3>
                <button
                  onClick={addCertification}
                  className="flex items-center space-x-1 text-xs px-3 py-1.5 bg-indigo-600 hover:bg-indigo-500 text-white rounded-lg font-semibold transition cursor-pointer"
                >
                  <Plus className="w-3.5 h-3.5" />
                  <span>Add Cert</span>
                </button>
              </div>

              {(resumeData.certifications || []).map((c, cIdx) => (
                <div key={c.id} className="bg-slate-950 border border-slate-800 rounded-xl p-4 space-y-3">
                  <div className="flex items-center justify-between border-b border-slate-800/80 pb-2">
                    <span className="text-xs font-bold text-indigo-400">Cert #{cIdx + 1}</span>
                    <button
                      onClick={() => removeCertification(c.id)}
                      className="text-rose-400 hover:text-rose-300 p-1 transition cursor-pointer"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                    <div>
                      <label className="text-[11px] font-medium text-slate-400 block mb-1">Certification Name</label>
                      <input
                        type="text"
                        value={c.name}
                        onChange={(e) => updateCertification(c.id, 'name', e.target.value)}
                        className="w-full bg-slate-900 border border-slate-800 rounded-lg p-2 text-xs text-white"
                      />
                    </div>

                    <div>
                      <label className="text-[11px] font-medium text-slate-400 block mb-1">Issuer</label>
                      <input
                        type="text"
                        value={c.issuer}
                        onChange={(e) => updateCertification(c.id, 'issuer', e.target.value)}
                        className="w-full bg-slate-900 border border-slate-800 rounded-lg p-2 text-xs text-white"
                      />
                    </div>

                    <div>
                      <label className="text-[11px] font-medium text-slate-400 block mb-1">Date</label>
                      <input
                        type="text"
                        value={c.date}
                        onChange={(e) => updateCertification(c.id, 'date', e.target.value)}
                        className="w-full bg-slate-900 border border-slate-800 rounded-lg p-2 text-xs text-white"
                      />
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Right Column: Live Rendered Resume Preview (Col 7-12) */}
        <div className="lg:col-span-6 bg-slate-950 border border-slate-800 rounded-2xl p-6 shadow-2xl overflow-hidden print:p-0 print:border-none print:bg-white print:text-black">
          
          <div className="flex items-center justify-between mb-4 print:hidden">
            <div className="flex items-center space-x-2">
              <Eye className="w-4 h-4 text-emerald-400" />
              <span className="text-xs font-bold text-slate-300 uppercase tracking-wider">Live Document Preview</span>
            </div>
            <span className="text-[10px] text-slate-500 bg-slate-900 px-2 py-0.5 rounded border border-slate-800">
              A4 Format Standard
            </span>
          </div>

          {/* The Styled Printable Sheet */}
          <div className={`p-8 rounded-xl shadow-2xl transition-all duration-300 ${
            template === 'modern' ? 'bg-[#0f172a] text-slate-100 border border-slate-800' :
            template === 'tech' ? 'bg-[#090d16] text-slate-100 border border-indigo-500/30' :
            template === 'minimal' ? 'bg-slate-950 text-slate-200 border border-slate-800' :
            'bg-[#0c1017] text-slate-100 font-serif border border-slate-800'
          }`}>
            
            {/* Header */}
            <div className="border-b border-slate-700/80 pb-4 mb-4">
              <h1 className="text-2xl font-black tracking-tight text-white">{resumeData.personalInfo.fullName}</h1>
              <p className="text-xs text-cyan-400 font-medium mt-1">
                {resumeData.personalInfo.location} • {resumeData.personalInfo.email} • {resumeData.personalInfo.phone}
              </p>
              {resumeData.personalInfo.linkedin && (
                <p className="text-[11px] text-slate-400 mt-0.5">
                  {resumeData.personalInfo.linkedin} • {resumeData.personalInfo.github}
                </p>
              )}
            </div>

            {/* Summary */}
            {resumeData.personalInfo.summary && (
              <div className="mb-4">
                <h2 className="text-xs uppercase font-extrabold text-indigo-400 tracking-wider mb-1">Professional Summary</h2>
                <p className="text-xs text-slate-300 leading-relaxed">{resumeData.personalInfo.summary}</p>
              </div>
            )}

            {/* Work Experience */}
            {resumeData.workExperience.length > 0 && (
              <div className="mb-4 space-y-3">
                <h2 className="text-xs uppercase font-extrabold text-indigo-400 tracking-wider border-b border-slate-800 pb-1">
                  Work Experience
                </h2>
                {resumeData.workExperience.map((exp) => (
                  <div key={exp.id} className="space-y-1">
                    <div className="flex justify-between items-baseline">
                      <span className="font-bold text-xs text-white">{exp.position} — <span className="text-slate-300">{exp.company}</span></span>
                      <span className="text-[11px] text-slate-400">{exp.startDate} – {exp.endDate}</span>
                    </div>
                    <ul className="list-disc pl-4 text-[11px] text-slate-300 space-y-0.5">
                      {exp.highlights.map((hl, idx) => (
                        <li key={idx}>{hl}</li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            )}

            {/* Skills */}
            {resumeData.skills.length > 0 && (
              <div className="mb-4">
                <h2 className="text-xs uppercase font-extrabold text-indigo-400 tracking-wider border-b border-slate-800 pb-1 mb-2">
                  Technical Core Competencies
                </h2>
                <div className="space-y-1.5 text-xs">
                  {resumeData.skills.map((cat, i) => (
                    <div key={i} className="flex flex-wrap items-baseline gap-1">
                      <span className="font-bold text-slate-200 text-[11px]">{cat.category}:</span>
                      <span className="text-slate-300 text-[11px]">{cat.skills.join(', ')}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Projects */}
            {resumeData.projects && resumeData.projects.length > 0 && (
              <div className="mb-4 space-y-2">
                <h2 className="text-xs uppercase font-extrabold text-indigo-400 tracking-wider border-b border-slate-800 pb-1 mb-1">
                  Key Projects & Systems
                </h2>
                {resumeData.projects.map((proj) => (
                  <div key={proj.id} className="text-xs space-y-0.5">
                    <div className="flex justify-between font-bold text-white">
                      <span>{proj.name} {proj.technologies && proj.technologies.length > 0 && <span className="text-[10px] font-normal text-cyan-400">({proj.technologies.join(', ')})</span>}</span>
                      {proj.link && <span className="text-[10px] text-slate-400">{proj.link}</span>}
                    </div>
                    <p className="text-[11px] text-slate-300">{proj.description}</p>
                  </div>
                ))}
              </div>
            )}

            {/* Education */}
            {resumeData.education.length > 0 && (
              <div className="mb-4">
                <h2 className="text-xs uppercase font-extrabold text-indigo-400 tracking-wider border-b border-slate-800 pb-1 mb-2">
                  Education
                </h2>
                {resumeData.education.map((edu) => (
                  <div key={edu.id} className="flex justify-between text-xs mb-1">
                    <div>
                      <span className="font-bold text-white">{edu.degree} in {edu.fieldOfStudy}</span>
                      <p className="text-[11px] text-slate-400">{edu.institution} {edu.honors && `• ${edu.honors}`}</p>
                    </div>
                    <span className="text-[11px] text-slate-400">{edu.startDate} – {edu.endDate}</span>
                  </div>
                ))}
              </div>
            )}

            {/* Certifications */}
            {resumeData.certifications && resumeData.certifications.length > 0 && (
              <div>
                <h2 className="text-xs uppercase font-extrabold text-indigo-400 tracking-wider border-b border-slate-800 pb-1 mb-2">
                  Certifications & Credentials
                </h2>
                <div className="flex flex-wrap gap-x-4 gap-y-1 text-xs">
                  {resumeData.certifications.map((cert) => (
                    <div key={cert.id} className="text-[11px] text-slate-300">
                      <strong className="text-white">{cert.name}</strong> — {cert.issuer} ({cert.date})
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* AI Wording Enhancement Modal */}
      {enhancingBullet && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4 animate-fadeIn">
          <div className="bg-slate-900 border border-slate-800 rounded-2xl max-w-lg w-full p-6 space-y-4 shadow-2xl">
            <div className="flex items-center justify-between border-b border-slate-800 pb-3">
              <div className="flex items-center space-x-2">
                <Sparkles className="w-5 h-5 text-cyan-400" />
                <h3 className="font-bold text-white text-base">AI Wording Polish & Metric Injection</h3>
              </div>
              <button
                onClick={() => setEnhancingBullet(null)}
                className="text-slate-400 hover:text-white"
              >
                ✕
              </button>
            </div>

            {isEnhancing ? (
              <div className="py-8 text-center space-y-3">
                <Bot className="w-8 h-8 text-cyan-400 animate-spin mx-auto" />
                <p className="text-xs text-slate-300 font-medium">Transforming bullet into high-impact metric statement...</p>
              </div>
            ) : (
              <div className="space-y-3">
                <p className="text-xs text-slate-400">Select an improved version to replace your bullet point:</p>

                {enhancedSuggestions.map((sug, idx) => (
                  <button
                    key={idx}
                    onClick={() => applyEnhancedSuggestion(sug.text)}
                    className="w-full text-left p-3 rounded-xl bg-slate-950 hover:bg-slate-800 border border-slate-800 hover:border-cyan-500/40 transition space-y-1 cursor-pointer group"
                  >
                    <span className="text-[10px] font-bold uppercase text-cyan-400 bg-cyan-500/10 px-2 py-0.5 rounded">
                      {sug.label}
                    </span>
                    <p className="text-xs text-slate-200 group-hover:text-white font-medium">"{sug.text}"</p>
                  </button>
                ))}
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
};
