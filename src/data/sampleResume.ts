import { ResumeData } from '../types';

export const SAMPLE_RESUME_DATA: ResumeData = {
  personalInfo: {
    fullName: "Alex Rivera",
    email: "alex.rivera@example.com",
    phone: "+1 (555) 234-5678",
    location: "San Francisco, CA",
    website: "https://alexrivera.dev",
    linkedin: "https://linkedin.com/in/alexrivera-tech",
    github: "https://github.com/alexrivera-dev",
    summary: "Senior Full-Stack & AI Software Engineer with 6+ years of experience designing scalable microservices, cloud-native backend infrastructure, and AI-driven web applications. Proven track record of reducing latency by 42% and driving 35% growth in user retention through performance optimization and seamless React/Node.js architecture."
  },
  workExperience: [
    {
      id: "exp-1",
      company: "Apex Tech Solutions",
      position: "Senior Full Stack & AI Engineer",
      location: "San Francisco, CA",
      startDate: "2022-03",
      endDate: "Present",
      current: true,
      highlights: [
        "Architected an enterprise LLM analytics gateway using Node.js, Express, and React, handling over 1.2M daily API requests with 99.98% uptime.",
        "Spearheaded database query optimization for PostgreSQL & Redis caching, reducing high-concurrency response times from 450ms to 85ms.",
        "Led a cross-functional team of 6 engineers to build real-time collaborative workspace tools with WebSockets and Tailwind CSS.",
        "Integrated automated CI/CD pipelines on Docker and GCP Cloud Run, accelerating release cycles from bi-weekly to daily deployments."
      ]
    },
    {
      id: "exp-2",
      company: "CloudScale Systems",
      position: "Full Stack Engineer",
      location: "San Jose, CA",
      startDate: "2019-06",
      endDate: "2022-02",
      current: false,
      highlights: [
        "Developed responsive customer dashboard web applications using React, TypeScript, and Redux Toolkit, increasing daily active engagement by 28%.",
        "Designed RESTful and GraphQL APIs in Python/FastAPI and Node.js serving over 500k monthly active users.",
        "Authored comprehensive unit & integration test suites in Jest & Cypress, boosting test coverage from 62% to 89%."
      ]
    }
  ],
  education: [
    {
      id: "edu-1",
      institution: "University of California, Berkeley",
      degree: "Bachelor of Science",
      fieldOfStudy: "Computer Science",
      startDate: "2015-08",
      endDate: "2019-05",
      gpa: "3.85 / 4.0",
      honors: "Dean's Honor List, Magna Cum Laude"
    }
  ],
  skills: [
    {
      category: "Frontend",
      skills: ["React 19", "TypeScript", "Next.js", "Tailwind CSS", "Redux", "HTML5/CSS3", "Vite"]
    },
    {
      category: "Backend & Cloud",
      skills: ["Node.js", "Express", "Python", "PostgreSQL", "Redis", "Docker", "GCP", "REST & GraphQL APIs", "Microservices"]
    },
    {
      category: "AI & Tools",
      skills: ["Gemini API", "LLM Integration", "Vector Search", "Git/GitHub", "CI/CD", "Jest/Cypress", "System Architecture"]
    }
  ],
  projects: [
    {
      id: "proj-1",
      name: "NeuralDoc - AI Document Analyzer",
      description: "Full-stack AI SaaS application for semantic PDF parsing, automated summarization, and interactive document QA using Gemini API.",
      technologies: ["React", "TypeScript", "Node.js", "Gemini API", "Tailwind CSS"],
      link: "https://github.com/alexrivera-dev/neuraldoc",
      highlights: [
        "Implemented real-time streaming response parsing with custom Server-Sent Events (SSE).",
        "Adopted by 15,000+ active users with 4.9/5 satisfaction rating."
      ]
    }
  ],
  certifications: [
    {
      id: "cert-1",
      name: "AWS Certified Solutions Architect – Associate",
      issuer: "Amazon Web Services",
      date: "2023-04"
    },
    {
      id: "cert-2",
      name: "Google Cloud Professional Cloud Architect",
      issuer: "Google Cloud",
      date: "2024-01"
    }
  ]
};

export const SAMPLE_JOB_DESCRIPTION = `
Job Title: Staff / Lead Full Stack Engineer - AI Platform
Company: Lumina AI Technologies
Location: San Francisco, CA (Hybrid / Remote Available)

About the Role:
Lumina AI is seeking a Staff/Lead Full Stack Engineer to lead our next-generation enterprise AI portal. You will build high-throughput full-stack web applications, architect cloud infrastructure, and embed generative AI capabilities into customer workflows.

Key Responsibilities:
- Lead the end-to-end architecture and implementation of scalable web applications using React, TypeScript, Node.js, and modern cloud serverless environments.
- Design, deploy, and maintain robust RESTful APIs and real-time streaming architectures interfacing with LLM models (Gemini / Claude / OpenAI).
- Optimize backend database performance (PostgreSQL, Redis, Vector Databases like Pinecone/pgvector) for sub-100ms query SLAs.
- Conduct code reviews, establish engineering best practices, and mentor junior and mid-level engineers.
- Collaborate closely with product managers, UX designers, and ML researchers to launch intuitive, accessible user interfaces.

Required Qualifications:
- 5+ years of software development experience with React, TypeScript, and Node.js.
- Strong hands-on experience with cloud deployment platforms (GCP, AWS, Docker, Kubernetes).
- Demonstrated expertise with AI API integrations, prompt engineering, streaming responses, and vector search.
- Solid understanding of database design, query indexing, microservices architecture, and security protocols.
- Bachelor's or Master's degree in Computer Science or equivalent practical experience.

Preferred Qualifications:
- Experience with WebSockets, micro-frontends, and performance monitoring tools (DataDog, Prometheus).
- Knowledge of state management frameworks and automated CI/CD tools.
- Previous experience in a high-growth tech startup or AI product domain.

Compensation:
$185,000 - $235,000 base salary + equity options + comprehensive health perks & 401(k) matching.
`;

export const SAMPLE_RESUME_TEXT = `
ALEX RIVERA
San Francisco, CA | alex.rivera@example.com | +1 (555) 234-5678 | linkedin.com/in/alexrivera-tech | github.com/alexrivera-dev

PROFESSIONAL SUMMARY
Senior Full-Stack & AI Software Engineer with 6+ years of experience designing scalable microservices, cloud-native backend infrastructure, and AI-driven web applications. Proven track record of reducing latency by 42% and driving 35% growth in user retention through performance optimization and seamless React/Node.js architecture.

WORK EXPERIENCE
Apex Tech Solutions | Senior Full Stack & AI Engineer | San Francisco, CA (Mar 2022 – Present)
• Architected an enterprise LLM analytics gateway using Node.js, Express, and React, handling over 1.2M daily API requests with 99.98% uptime.
• Spearheaded database query optimization for PostgreSQL & Redis caching, reducing high-concurrency response times from 450ms to 85ms.
• Led a cross-functional team of 6 engineers to build real-time collaborative workspace tools with WebSockets and Tailwind CSS.
• Integrated automated CI/CD pipelines on Docker and GCP Cloud Run, accelerating release cycles from bi-weekly to daily deployments.

CloudScale Systems | Full Stack Engineer | San Jose, CA (Jun 2019 – Feb 2022)
• Developed responsive customer dashboard web applications using React, TypeScript, and Redux Toolkit, increasing daily active engagement by 28%.
• Designed RESTful and GraphQL APIs in Python/FastAPI and Node.js serving over 500k monthly active users.
• Authored comprehensive unit & integration test suites in Jest & Cypress, boosting test coverage from 62% to 89%.

EDUCATION
University of California, Berkeley | B.S. in Computer Science (2015 – 2019) | GPA: 3.85/4.0 (Magna Cum Laude)

SKILLS
• Languages & Frameworks: TypeScript, JavaScript, React, Node.js, Express, Python, Next.js, HTML5/CSS3, Tailwind CSS
• Backend & Cloud: PostgreSQL, Redis, RESTful APIs, GraphQL, Microservices, Docker, GCP Cloud Run, AWS
• AI & Tools: Gemini API, LLM Integration, Vector Search, Git/GitHub, CI/CD, Jest, Cypress, WebSockets
`.trim();
