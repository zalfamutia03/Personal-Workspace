
export const profile = {
  name: 'Zalfa Mutia Anwar',
  initials: 'ZMA',
  role: 'Informatics Engineering Student',
  location: 'Semarang, Indonesia',

  image: 'profile.jpg',

  email: 'zalfamutia03@gmail.com',
  github: 'https://github.com/zalfamutia03',
  linkedin: 'https://www.linkedin.com/in/zalfamutiaanwar/',

  cv: '',

  introduction:
    'I am a Diploma III Informatics Engineering student at Politeknik Negeri Semarang with interests in software development, data analytics, and artificial intelligence.',

  biography:
    'My experience comes from academic assignments, personal projects, and hands-on technical experiments. I have worked on web and mobile applications, e-commerce data analysis, and language model security experiments. I am also developing PostureCare, a final year project focused on sitting posture monitoring. Through these projects, I continue to develop my technical knowledge, analytical thinking, and problem-solving abilities.',

  education: [
    {
      institution: 'Politeknik Negeri Semarang',
      degree: 'Diploma III in Informatics Engineering',
      period: '2024 — Present',

      description:
        'Pursuing a diploma in Informatics Engineering with interests in software development, data analytics, database management, artificial intelligence, and cybersecurity.',
    },
  ],
}

/* HARD SKILLS */

export const skillGroups = [
  {
    id: '01',
    title: 'Programming Languages',
    skills: [
      'Python',
      'JavaScript',
      'TypeScript',
      'Dart',
      'SQL',
      'HTML',
      'CSS',
    ],
  },

  {
    id: '02',
    title: 'Web Development',
    skills: [
      'React.js',
      'Vite',
      'Tailwind CSS',
      'Motion',
      'Responsive Web Design',
    ],
  },

  {
    id: '03',
    title: 'Mobile Development',
    skills: [
      'Flutter',
      'Provider',
      'API Integration',
      'Socket.IO',
      'Deep Linking',
    ],
  },

  {
    id: '04',
    title: 'Data Analytics',
    skills: [
      'Data Cleaning',
      'Exploratory Data Analysis',
      'Data Visualization',
      'Big Data Analytics',
      'Sentiment Analysis',
      'Microsoft Excel',
      'Business Data Analysis',
    ],
  },

  {
    id: '05',
    title: 'Database Management',
    skills: [
      'PostgreSQL',
      'Supabase',
      'SQL Queries',
      'Relational Databases',
    ],
  },

  {
    id: '06',
    title: 'Artificial Intelligence',
    skills: [
      'Large Language Models',
      'Prompt Engineering',
      'PyTorch',
      'Hugging Face Transformers',
      'Gemini API Integration',
    ],
  },

  {
    id: '07',
    title: 'Cybersecurity',
    skills: [
      'Cybersecurity Fundamentals',
      'Network Security Fundamentals',
      'Industrial Cybersecurity',
      'Prompt Injection Testing',
      'LLM Security',
    ],
  },

  {
    id: '08',
    title: 'UI/UX & Interface Development',
    skills: [
      'UI Design',
      'Interactive Interface Design',
      'Design Systems',
      'Responsive Layout',
    ],
  },

  {
    id: '09',
    title: 'Development Tools & Platforms',
    skills: [
      'Git',
      'GitHub',
      'Visual Studio Code',
      'Vercel',
      'Firebase',
      'npm',
    ],
  },
]

/* SOFT SKILLS */

export interface SoftSkill {
  id: string
  title: string
  description: string
}

export const softSkills: SoftSkill[] = [
  {
    id: '01',
    title: 'Problem Solving',

    description:
      'Identifying technical issues and working through practical solutions.',
  },

  {
    id: '02',
    title: 'Analytical Thinking',

    description:
      'Examining data, patterns, and information to develop meaningful insights.',
  },

  {
    id: '03',
    title: 'Critical Thinking',

    description:
      'Evaluating different approaches and reviewing the quality of solutions.',
  },

  {
    id: '04',
    title: 'Attention to Detail',

    description:
      'Paying close attention to implementation, functionality, and interface consistency.',
  },

  {
    id: '05',
    title: 'Adaptability',

    description:
      'Exploring new technologies, tools, and development approaches.',
  },

  {
    id: '06',
    title: 'Creativity',

    description:
      'Developing original ideas and designing digital experiences.',
  },

  {
    id: '07',
    title: 'Continuous Learning',

    description:
      'Expanding technical knowledge through projects, experiments, and independent learning.',
  },

  {
    id: '08',
    title: 'Persistence',

    description:
      'Working through debugging, revisions, and technical challenges.',
  },
]

/* CERTIFICATIONS */

export interface Certification {
  title: string
  issuer: string
  year: string
  issuedDate?: string
  expirationDate?: string
  credentialId?: string
  description?: string
  skills?: string[]
  image?: string
  credentialUrl?: string
}

export const certifications: Certification[] = [
  {
    title:
      'SOLUSI247 Certified Associate – Big Data Analyst',

    issuer: 'PT Dua Empat Tujuh (SOLUSI247)',

    year: '2026',

    issuedDate: 'January 2026',

    expirationDate: 'January 2030',

    credentialId: 'SCA511-2508-260135039',

    description:
      'Earned the SOLUSI247 Big Data Analyst Associate certification after successfully completing the certification examination.',

    skills: [
      'Big Data Analytics',
    ],

    image: 'certificates/big-data-analyst.jpg',

    credentialUrl: '',
  },

  {
    title: 'Industrial Cybersecurity Essentials',

    issuer: 'Cisco Networking Academy',

    year: '2026',

    issuedDate: 'May 12, 2026',

    credentialId:
      '38da1fa3-1a76-47bb-8650-7016d598d321',

    description:
      'Successfully completed the Industrial Cybersecurity Essentials course offered by South Bandung Informatic through the Cisco Networking Academy program.',

    skills: [
      'Cybersecurity',
      'Network Security',
      'Industrial Cybersecurity',
    ],

    image: 'certificates/industrial-cybersecurity.jpg',

    credentialUrl: '',
  },
]

/* EXPERIENCE */

export interface Experience {
  role: string
  organization: string
  period: string
  description: string
}

export const experiences: Experience[] = []
