// ✏️  EDIT THIS FILE — everything on the site comes from here.

export const profile = {
  name: 'Arun Natarajan',
  role: 'Software Developer',
  tagline: 'I build clean, fast and reliable web applications.',
  // Big stacked headline on the home section; the item with accent: true is shown in italic color
  headline: [
    { text: 'Software developer.' },
    { text: 'Problem solver.', accent: true },
    { text: 'Lifelong learner.' },
  ],
  highlights: ['Web apps', 'APIs', 'Clean code'],
  photoCaption: 'Curious by nature. Built to ship.',
  location: 'India',
  email: 'arun.natarajan01@gmail.com',
  resumeUrl: '', // e.g. './resume.pdf' (put the file in /public)
  avatar: './myphoto.jpeg', // file lives in /public; empty = initials
  about: [
    'I am a developer who enjoys turning ideas into working products. I care about readable code, good user experience and shipping things that last.',
    'Outside of work I like learning new technologies, contributing to open source and sharing what I learn.',
  ],
  socials: {
    github: 'https://github.com/arunnatarajan026-cloud',
    linkedin: 'https://www.linkedin.com/in/arun-natarajan-b0301842/',
    twitter: '',
  },
}

export const skills = [
  { group: 'Frontend', items: ['React', 'JavaScript', 'TypeScript', 'HTML', 'CSS'] },
  { group: 'Backend', items: ['Node.js', 'Express', 'Python', 'REST APIs'] },
  { group: 'Data', items: ['PostgreSQL', 'MongoDB', 'MySQL'] },
  { group: 'Tools', items: ['Git', 'GitHub Actions', 'Docker', 'Linux', 'VS Code'] },
]

export const experience = [
  {
    role: 'Software Developer',
    company: 'VHL Technologies Inc',
    period: '2026 — Present',
    points: [
      'I leveraged my expertise as a Automation Engineer to innovate testing processes. By building an Autonomous AI Agent, I transformed the end-to-end testing pipeline, enabling seamless integration with CI/CD workflows. My focus on quality governance and AI-driven testing strategies has allowed me to enhance testing accuracy and efficiency while maintaining high standards.',
      'Worked closely with design and product to ship on schedule.',
    ],
  },
  {
    role: 'Principal Software Engineer',
    company: 'FIS',
    period: '2013 — 2025',
    points: [
      'Developed internal dashboards with React and REST APIs.',
      'Wrote unit tests and improved CI pipeline reliability.',
    ],
  },
]

export const projects = [
  {
    title: 'AI-Powered-Job-and-Career-research-assistant',
    description: 'A full-stack web app that solves a real problem. Describe what it does and why it matters.',
    tech: ['Flask', 'Python', 'Gemini AI', 'Docker'],
    github: 'https://github.com/arunnatarajan026-cloud/AI-Powered-Job-and-Career-research-assistant',
    demo: 'https://ai-career-research-assistant-dbp9.onrender.com/login',
  },
]

export const education = [
  {
    degree: 'B.E. / B.Tech Chemical',
    school: 'Madras University',  
  },
]
