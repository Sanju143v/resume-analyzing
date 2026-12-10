import express from "express";
import path from "path";
import dotenv from "dotenv";
import { GoogleGenAI, Type } from "@google/genai";
import { createServer as createViteServer } from "vite";

dotenv.config();

const app = express();
app.use(express.json({ limit: "20mb" }));

// Initialize Gemini Client safely
const getGeminiClient = () => {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    throw new Error("GEMINI_API_KEY is not set in environment variables.");
  }
  return new GoogleGenAI({
    apiKey,
    httpOptions: {
      headers: {
        "User-Agent": "aistudio-build",
      },
    },
  });
};

// Health Check API
app.get("/api/health", (req, res) => {
  res.json({ status: "ok", timestamp: new Date().toISOString() });
});

// 1. Semantic ATS Analysis Endpoint
app.post("/api/analyze-ats", async (req, res) => {
  try {
    const { resumeText, jobDescription, pdfBase64 } = req.body;

    if (!resumeText && !pdfBase64) {
      return res.status(400).json({ error: "Resume text or PDF file is required." });
    }

    const ai = getGeminiClient();

    const systemInstruction = `
You are an expert AI-driven Enterprise Applicant Tracking System (ATS) auditor and Senior Executive Technical Recruiter.
Your goal is to perform a rigorous, SEMANTIC (non-rule-based) analysis of a candidate's resume against a given Job Description (or general market requirements if no JD provided).

DO NOT perform simple word-matching or basic regex checks. Instead, evaluate deep semantic alignment:
1. Contextual skill mastery (e.g. knowing that "Next.js" implies "React", "PostgreSQL" implies "Relational Databases").
2. Metric & Impact density (quantifiable achievements like %, $, numbers vs vague passive statements).
3. Section-by-section parsability, clarity, action verb strength, and professional tone.
4. Identification of overused buzzwords/fluff vs high-value recruiter signal.
5. Critical hard skill gaps and missing high-priority domain keywords.

Return a structured JSON object matching the exact schema requested.
`;

    const contentsParts: any[] = [];

    if (pdfBase64) {
      contentsParts.push({
        inlineData: {
          mimeType: "application/pdf",
          data: pdfBase64,
        },
      });
      contentsParts.push({
        text: `The attached PDF document is the candidate's resume.
Job Description for analysis:
${jobDescription || "Targeting a Senior Software / Tech Professional Role."}

Perform complete semantic ATS auditing and output the analysis JSON.`,
      });
    } else {
      contentsParts.push({
        text: `Candidate Resume Text:
---
${resumeText}
---

Target Job Description:
---
${jobDescription || "Targeting a Senior Software / Tech Professional Role."}
---

Perform complete semantic ATS auditing and output the analysis JSON.`,
      });
    }

    const response = await ai.models.generateContent({
      model: "gemini-3.6-flash",
      contents: { parts: contentsParts },
      config: {
        systemInstruction,
        temperature: 0.1,
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            overallScore: { type: Type.NUMBER, description: "Overall ATS match score between 0 and 100" },
            subScores: {
              type: Type.OBJECT,
              properties: {
                keywordMatch: { type: Type.NUMBER },
                formattingParsability: { type: Type.NUMBER },
                quantifiableImpact: { type: Type.NUMBER },
                actionVerbStrength: { type: Type.NUMBER },
                relevanceAndTone: { type: Type.NUMBER },
              },
              required: ["keywordMatch", "formattingParsability", "quantifiableImpact", "actionVerbStrength", "relevanceAndTone"],
            },
            executiveSummary: { type: Type.STRING, description: "Professional 2-3 sentence overview of candidate match" },
            matchRating: { type: Type.STRING, description: "Strong Match | Moderate Match | Low Match | Requires Major Revision" },
            hardSkillsFound: { type: Type.ARRAY, items: { type: Type.STRING } },
            hardSkillsMissing: { type: Type.ARRAY, items: { type: Type.STRING } },
            softSkillsFound: { type: Type.ARRAY, items: { type: Type.STRING } },
            softSkillsMissing: { type: Type.ARRAY, items: { type: Type.STRING } },
            overusedBuzzwords: { type: Type.ARRAY, items: { type: Type.STRING } },
            sectionAudits: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                properties: {
                  sectionName: { type: Type.STRING },
                  score: { type: Type.NUMBER },
                  status: { type: Type.STRING, description: "excellent | good | needs_improvement | critical" },
                  feedback: { type: Type.STRING },
                  issues: { type: Type.ARRAY, items: { type: Type.STRING } },
                  quickFixes: { type: Type.ARRAY, items: { type: Type.STRING } },
                },
                required: ["sectionName", "score", "status", "feedback", "issues", "quickFixes"],
              },
            },
            topPriorityFixes: { type: Type.ARRAY, items: { type: Type.STRING } },
            suggestedBulletFixes: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                properties: {
                  original: { type: Type.STRING },
                  improved: { type: Type.STRING },
                  reason: { type: Type.STRING },
                },
                required: ["original", "improved", "reason"],
              },
            },
          },
          required: [
            "overallScore",
            "subScores",
            "executiveSummary",
            "matchRating",
            "hardSkillsFound",
            "hardSkillsMissing",
            "softSkillsFound",
            "softSkillsMissing",
            "overusedBuzzwords",
            "sectionAudits",
            "topPriorityFixes",
            "suggestedBulletFixes",
          ],
        },
      },
    });

    const result = JSON.parse(response.text || "{}");
    return res.json(result);
  } catch (err: any) {
    console.error("Error in /api/analyze-ats:", err);
    res.status(500).json({ error: err.message || "Failed to analyze resume ATS score." });
  }
});

// 2. AI Wording & Bullet Enhancer Endpoint
app.post("/api/enhance-wording", async (req, res) => {
  try {
    const { text, context, targetRole } = req.body;
    if (!text) {
      return res.status(400).json({ error: "Text is required to enhance." });
    }

    const ai = getGeminiClient();

    const response = await ai.models.generateContent({
      model: "gemini-3.6-flash",
      contents: `You are an executive resume writer. Enhance the following resume bullet point or text.
Context: ${context || "Work Experience Bullet Point"}
Target Role: ${targetRole || "Senior Technology Role"}

Original Text: "${text}"

Provide 3 distinct polished versions with strong action verbs, metric-oriented outcomes (using placeholder [X%] or [2x] if necessary), and maximum recruiter impact. Also provide a brief explanation of the key improvements made.`,
      config: {
        temperature: 0.2,
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            improvedVersions: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                properties: {
                  label: { type: Type.STRING, description: "e.g., Metric-Driven, Executive Tone, Concise" },
                  text: { type: Type.STRING },
                },
                required: ["label", "text"],
              },
            },
            keyImprovements: { type: Type.ARRAY, items: { type: Type.STRING } },
          },
          required: ["improvedVersions", "keyImprovements"],
        },
      },
    });

    const data = JSON.parse(response.text || "{}");
    res.json(data);
  } catch (err: any) {
    console.error("Error in /api/enhance-wording:", err);
    res.status(500).json({ error: err.message || "Failed to enhance wording." });
  }
});

// 3. Tailored Cover Letter Generator Endpoint
app.post("/api/generate-cover-letter", async (req, res) => {
  try {
    const { resumeData, coverLetterOptions } = req.body;
    if (!coverLetterOptions || !coverLetterOptions.jobTitle || !coverLetterOptions.companyName) {
      return res.status(400).json({ error: "Job title and company name are required." });
    }

    const ai = getGeminiClient();

    const prompt = `
Generate a compelling, highly customized Cover Letter for a job applicant.

Candidate Info / Resume Context:
${typeof resumeData === 'string' ? resumeData : JSON.stringify(resumeData, null, 2)}

Target Details:
- Job Title: ${coverLetterOptions.jobTitle}
- Company Name: ${coverLetterOptions.companyName}
- Job Description: ${coverLetterOptions.jobDescription || "Not provided - use role best practices"}
- Desired Tone: ${coverLetterOptions.tone || "Professional"}
- Focus Areas: ${coverLetterOptions.focusAreas?.join(", ") || "Key achievements, relevant technical skills, culture alignment"}
- Custom Instructions: ${coverLetterOptions.customInstructions || "None"}

Requirements:
- Structure with clear Subject Line, Salutation, Engaging Opening Hook, 2 Core Value Paragraphs showcasing specific achievements aligned with the JD, and a confident Call to Action Closing.
- Do NOT use generic placeholder fluff ("I am writing to apply..."). Use a tailored narrative that connects candidate strengths with the target company's mission and position demands.
`;

    const response = await ai.models.generateContent({
      model: "gemini-3.6-flash",
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            subjectLine: { type: Type.STRING },
            salutation: { type: Type.STRING },
            openingParagraph: { type: Type.STRING },
            bodyParagraph1: { type: Type.STRING },
            bodyParagraph2: { type: Type.STRING },
            closingParagraph: { type: Type.STRING },
            fullText: { type: Type.STRING, description: "Complete, nicely formatted markdown cover letter" },
            keyHighlightsUsed: { type: Type.ARRAY, items: { type: Type.STRING } },
          },
          required: ["subjectLine", "salutation", "openingParagraph", "bodyParagraph1", "bodyParagraph2", "closingParagraph", "fullText", "keyHighlightsUsed"],
        },
      },
    });

    const data = JSON.parse(response.text || "{}");
    res.json(data);
  } catch (err: any) {
    console.error("Error in /api/generate-cover-letter:", err);
    res.status(500).json({ error: err.message || "Failed to generate cover letter." });
  }
});

// 4. Skill-Gap Analysis Endpoint
app.post("/api/skill-gap", async (req, res) => {
  try {
    const { resumeText, jobDescription, targetRole } = req.body;
    if (!jobDescription) {
      return res.status(400).json({ error: "Job description is required for skill-gap analysis." });
    }

    const ai = getGeminiClient();

    const response = await ai.models.generateContent({
      model: "gemini-3.6-flash",
      contents: `Perform a detailed technical & professional Skill-Gap Analysis comparing candidate resume to target job post.

Resume Text:
${resumeText || "Candidate background provided in general technical skills"}

Job Description / Target Role:
Target Role: ${targetRole || "Target Position"}
${jobDescription}

Evaluate missing technical skills, tools, frameworks, certifications, and domain expertise. Create a structured gap assessment and a phased learning roadmap to reach 100% readiness.`,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            targetRole: { type: Type.STRING },
            matchPercentage: { type: Type.NUMBER },
            readinessLevel: { type: Type.STRING, description: "Ready for Interview | Minor Gap (1-2 weeks) | Moderate Gap (1-2 months) | Significant Gap" },
            masteredSkills: { type: Type.ARRAY, items: { type: Type.STRING } },
            criticalGaps: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                properties: {
                  skill: { type: Type.STRING },
                  category: { type: Type.STRING, description: "Technical | Tool/Framework | Domain Knowledge | Soft Skill" },
                  impactOnRole: { type: Type.STRING, description: "High | Medium" },
                  recommendation: { type: Type.STRING },
                },
                required: ["skill", "category", "impactOnRole", "recommendation"],
              },
            },
            learningRoadmap: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                properties: {
                  phase: { type: Type.STRING },
                  timeframe: { type: Type.STRING },
                  focus: { type: Type.STRING },
                  suggestedProjectsOrCourses: { type: Type.ARRAY, items: { type: Type.STRING } },
                },
                required: ["phase", "timeframe", "focus", "suggestedProjectsOrCourses"],
              },
            },
          },
          required: ["targetRole", "matchPercentage", "readinessLevel", "masteredSkills", "criticalGaps", "learningRoadmap"],
        },
      },
    });

    const data = JSON.parse(response.text || "{}");
    res.json(data);
  } catch (err: any) {
    console.error("Error in /api/skill-gap:", err);
    res.status(500).json({ error: err.message || "Failed to analyze skill gap." });
  }
});

// 5. Salary Negotiation Assistant Endpoint
app.post("/api/salary-advisor", async (req, res) => {
  try {
    const { jobTitle, location, experienceLevel, currentOffer, resumeSummary } = req.body;
    if (!jobTitle) {
      return res.status(400).json({ error: "Job title is required." });
    }

    const ai = getGeminiClient();

    const response = await ai.models.generateContent({
      model: "gemini-3.6-flash",
      contents: `You are an elite executive compensation coach and salary negotiation strategist.
Analyze compensation data and create a salary negotiation strategy for:
Job Title: ${jobTitle}
Location: ${location || "United States / Major Tech Hub"}
Experience Level: ${experienceLevel || "Senior (5-8 yrs)"}
Current Offer / Anchor: ${currentOffer || "Not stated / Seeking benchmark"}
Candidate Background: ${resumeSummary || "Experienced tech professional"}

Return estimated 2026 market ranges (25th, 50th, 75th, 90th percentile in USD or local currency), leverage score (0-100), negotiation tactics, full customizable email/verbal negotiation scripts for counter-offers, and objection handling matrix.`,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            targetRole: { type: Type.STRING },
            location: { type: Type.STRING },
            experienceLevel: { type: Type.STRING },
            leverageScore: { type: Type.NUMBER },
            marketRanges: {
              type: Type.OBJECT,
              properties: {
                p25: { type: Type.NUMBER },
                p50: { type: Type.NUMBER },
                p75: { type: Type.NUMBER },
                p90: { type: Type.NUMBER },
                currency: { type: Type.STRING },
              },
              required: ["p25", "p50", "p75", "p90", "currency"],
            },
            strategicAdvice: { type: Type.ARRAY, items: { type: Type.STRING } },
            negotiationScripts: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                properties: {
                  scenario: { type: Type.STRING },
                  channel: { type: Type.STRING, description: "Email | Verbal/Phone" },
                  script: { type: Type.STRING },
                  proTips: { type: Type.STRING },
                },
                required: ["scenario", "channel", "script", "proTips"],
              },
            },
            objectionHandlers: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                properties: {
                  objection: { type: Type.STRING },
                  recommendedResponse: { type: Type.STRING },
                },
                required: ["objection", "recommendedResponse"],
              },
            },
          },
          required: ["targetRole", "location", "experienceLevel", "leverageScore", "marketRanges", "strategicAdvice", "negotiationScripts", "objectionHandlers"],
        },
      },
    });

    const data = JSON.parse(response.text || "{}");
    res.json(data);
  } catch (err: any) {
    console.error("Error in /api/salary-advisor:", err);
    res.status(500).json({ error: err.message || "Failed to generate salary negotiation strategy." });
  }
});

// 6. Mock Interview Practice Endpoints
app.post("/api/mock-interview/generate-questions", async (req, res) => {
  try {
    const { jobTitle, jobDescription, resumeText } = req.body;
    const ai = getGeminiClient();

    const response = await ai.models.generateContent({
      model: "gemini-3.6-flash",
      contents: `You are a Senior Hiring Manager conducting a top-tier job interview.
Job Title: ${jobTitle || "Software Engineer"}
Job Description: ${jobDescription || "Full stack engineering role with cloud and AI focus"}
Candidate Resume: ${resumeText || "Experienced candidate"}

Generate 5 tailored, highly realistic interview questions covering Behavioral, Technical, Situational, and Culture Fit.`,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.ARRAY,
          items: {
            type: Type.OBJECT,
            properties: {
              id: { type: Type.STRING },
              question: { type: Type.STRING },
              category: { type: Type.STRING, description: "Behavioral | Technical | Situational | Culture Fit | Leadership" },
              difficulty: { type: Type.STRING, description: "Medium | Hard | Expert" },
              hint: { type: Type.STRING },
              expectedKeyPoints: { type: Type.ARRAY, items: { type: Type.STRING } },
            },
            required: ["id", "question", "category", "difficulty", "hint", "expectedKeyPoints"],
          },
        },
      },
    });

    const questions = JSON.parse(response.text || "[]");
    res.json({ questions });
  } catch (err: any) {
    console.error("Error in /api/mock-interview/generate-questions:", err);
    res.status(500).json({ error: err.message || "Failed to generate interview questions." });
  }
});

app.post("/api/mock-interview/evaluate", async (req, res) => {
  try {
    const { question, userAnswer, jobDescription } = req.body;
    if (!question || !userAnswer) {
      return res.status(400).json({ error: "Question and candidate answer are required." });
    }

    const ai = getGeminiClient();

    const response = await ai.models.generateContent({
      model: "gemini-3.6-flash",
      contents: `Evaluate the following candidate interview response using the STAR methodology (Situation, Task, Action, Result).

Question: "${question.question}"
Category: ${question.category}
Expected Key Points: ${question.expectedKeyPoints?.join(", ")}
Target Role Context: ${jobDescription || "Senior technical role"}

Candidate Answer:
"${userAnswer}"

Provide an objective score (0-100), STAR breakdown analysis, key strengths, constructive improvement tips, confidence tone feedback, and an exemplary model response.`,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            score: { type: Type.NUMBER },
            starBreakdown: {
              type: Type.OBJECT,
              properties: {
                situation: { type: Type.STRING },
                task: { type: Type.STRING },
                action: { type: Type.STRING },
                result: { type: Type.STRING },
              },
              required: ["situation", "task", "action", "result"],
            },
            strengths: { type: Type.ARRAY, items: { type: Type.STRING } },
            areasToImprove: { type: Type.ARRAY, items: { type: Type.STRING } },
            improvedSampleAnswer: { type: Type.STRING },
            confidenceToneFeedback: { type: Type.STRING },
          },
          required: ["score", "starBreakdown", "strengths", "areasToImprove", "improvedSampleAnswer", "confidenceToneFeedback"],
        },
      },
    });

    const evaluation = JSON.parse(response.text || "{}");
    res.json(evaluation);
  } catch (err: any) {
    console.error("Error in /api/mock-interview/evaluate:", err);
    res.status(500).json({ error: err.message || "Failed to evaluate response." });
  }
});

// 7. LinkedIn Profile Optimizer Endpoint
app.post("/api/linkedin-optimize", async (req, res) => {
  try {
    const { resumeText, targetRole } = req.body;
    const ai = getGeminiClient();

    const response = await ai.models.generateContent({
      model: "gemini-3.6-flash",
      contents: `Transform this candidate's resume into a high-visibility, recruiter-optimized LinkedIn profile layout.

Target Role: ${targetRole || "Senior Technology Leader"}
Resume:
${resumeText}

Provide 3 high-impact LinkedIn headlines, a compelling First-Person 'About' story summary, top search keywords recruiters search for, and profile optimization tips.`,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            headlineOptions: { type: Type.ARRAY, items: { type: Type.STRING } },
            aboutSection: { type: Type.STRING },
            recruiterKeywords: { type: Type.ARRAY, items: { type: Type.STRING } },
            profileStrengths: { type: Type.ARRAY, items: { type: Type.STRING } },
            suggestedImprovements: { type: Type.ARRAY, items: { type: Type.STRING } },
          },
          required: ["headlineOptions", "aboutSection", "recruiterKeywords", "profileStrengths", "suggestedImprovements"],
        },
      },
    });

    const data = JSON.parse(response.text || "{}");
    res.json(data);
  } catch (err: any) {
    console.error("Error in /api/linkedin-optimize:", err);
    res.status(500).json({ error: err.message || "Failed to optimize LinkedIn profile." });
  }
});

// Start Express Server
async function startServer() {
  const PORT = 3000;

  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`ResuMatch AI server running on http://0.0.0.0:${PORT}`);
  });
}

startServer();
