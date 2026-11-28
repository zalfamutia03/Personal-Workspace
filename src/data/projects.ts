
export type ProjectCategory =
  | 'development'
  | 'analytics'
  | 'ai'

export interface Project {
  id: string
  number: string
  title: string
  subtitle: string
  category: ProjectCategory
  status: string
  description: string
  problem: string
  solution: string
  features: string[]
  technologies: string[]
  image: string
  github?: string
  demo?: string
}

export const projects: Project[] = [
  {
    id: 'mimoboth',
    number: '001',
    title: 'Mimoboth',
    subtitle: 'Interactive Web Application',
    category: 'development',
    status: 'Personal Project',

    description:
      'An online photobooth application designed to create shared photography experiences across different locations.',

    problem:
      'Physical distance makes it difficult for people to enjoy traditional photobooth experiences together.',

    solution:
      'A web-based photobooth designed to make shared photography experiences accessible remotely.',

    features: [
      'Camera-based photography interface',
      'Custom photostrip frame designs',
      'Digital photo composition',
      'Online photobooth experience',
    ],

    technologies: [
      'React',
      'TypeScript',
      'Supabase',
      'Vercel',
    ],

    image: 'projects/photobooth/cover.png',

    github: '',
    demo: '',
  },

  {
    id: 'olist-analysis',
    number: '002',
    title: 'E-Commerce Data Analysis',
    subtitle: 'Olist Brazilian E-Commerce Dataset',
    category: 'analytics',
    status: 'Data Analytics Project',

    description:
      'An exploratory analysis of e-commerce transactions, customer behavior, revenue trends, and product performance.',

    problem:
      'Large transactional datasets require structured analysis to identify useful business insights.',

    solution:
      'Using SQL and Python to explore business performance, customer behavior, and revenue patterns.',

    features: [
      'Monthly revenue analysis',
      'Product category performance',
      'Repeat purchase analysis',
      'Customer geographical analysis',
      'Customer review and sentiment analysis',
    ],

    technologies: [
      'Python',
      'SQL',
      'Data Analysis',
    ],

    image: 'projects/olist/cover.png',

    github: '',
    demo: '',
  },

  {
    id: 'llm-security',
    number: '003',
    title: 'LLM Security Experiment',
    subtitle: 'Prompt Injection & AI Security',
    category: 'ai',
    status: 'Academic Project',

    description:
      'An academic experiment exploring prompt injection vulnerabilities and the behavior of large language models.',

    problem:
      'Language models may respond to malicious instructions embedded within untrusted content.',

    solution:
      'Conducting controlled experiments to observe model responses to prompt injection scenarios.',

    features: [
      'Indirect prompt injection experiments',
      'Language model response evaluation',
      'Controlled security testing',
      'Experimental documentation',
    ],

    technologies: [
      'Python',
      'PyTorch',
      'Transformers',
      'Qwen',
      'CUDA',
    ],

    image: 'projects/ai-lab/cover.png',

    github: '',
    demo: '',
  },

  {
    id: 'personal-workspace',
    number: '004',
    title: 'Personal Digital Workspace',
    subtitle: 'Interactive IT Portfolio',
    category: 'development',
    status: 'In Development',

    description:
      'A multidisciplinary IT portfolio combining a futuristic interface with an interactive digital workspace.',

    problem:
      'Conventional portfolio templates often provide limited opportunities for personal expression and project exploration.',

    solution:
      'Creating a custom workspace interface to present technical skills, personal information, and multidisciplinary projects.',

    features: [
      'Interactive workspace navigation',
      'Custom Soft Pink Tech design system',
      'Interactive profile portrait',
      'Categorized project showcase',
    ],

    technologies: [
      'React',
      'TypeScript',
      'Vite',
      'Tailwind CSS',
      'Motion',
    ],

    image: 'projects/portfolio/cover.png',

    github: '',
    demo: '',
  },

  {
    id: 'dentalink',
    number: '005',
    title: 'Dentalink',
    subtitle: 'Mobile Dental Healthcare Application',
    category: 'development',
    status: 'Mobile Application Project',

    description:
      'A Flutter-based mobile healthcare application connecting dental patients and dentists through digital appointment booking, remote consultations, health records, and AI-assisted preliminary dental assessments.',

    problem:
      'Dental patients and dentists need a convenient platform to manage appointments, consultations, medical records, prescriptions, and access to dental health information.',

    solution:
      'Developing a mobile application with dedicated patient and doctor interfaces that integrates appointment scheduling, digital health records, real-time communication, AI-assisted assessments, educational resources, and patient engagement features.',

    features: [
      'Dual user roles for patients and doctors',
      'Patient appointment booking based on dentist availability and location',
      'Online chat and video consultation',
      'AI-assisted preliminary dental assessments using Gemini API',
      'Digital consultation history and health records',
      'Dental health education through articles and videos',
      'DentaPoints reward system and voucher redemption',
      'Tier-based loyalty membership: Silver, Gold, and Platinum',
      'Doctor dashboard for appointment and patient queue management',
      'Digital prescription creation and management',
      'Patient medical history and consultation records',
      'Practice statistics and consultation insights',
      'Direct communication between doctors and patients',
    ],

    technologies: [
      'Flutter',
      'Dart',
      'Provider',
      'AppLinks',
      'HTTP',
      'Socket.IO',
      'Firebase Local Notifications',
      'Gemini API',
      'Flutter Map',
      'LatLong2',
      'Table Calendar',
      'Flutter Quill',
      'Google Fonts',
    ],

    image: 'projects/dentalink/cover.png',

    github: '',
    demo: '',
  },

  {
    id: 'posturecare',
    number: '006',
    title: 'PostureCare',
    subtitle: 'Sitting Posture Monitoring System',
    category: 'development',
    status: 'Final Year Project',

    description:
      'A final year project focused on developing a sitting posture monitoring system to support awareness of ergonomic sitting habits.',

    problem:
      'During prolonged sitting activities, individuals may be unaware of their sitting posture and potentially unhealthy ergonomic habits.',

    solution:
      'Developing a sitting posture monitoring system designed to help users become more aware of their posture during daily activities.',

    features: [
      'Sitting posture monitoring',
    ],

    technologies: [],

    image: 'projects/posturecare/cover.png',

    github: '',
    demo: '',
  },

  {
    id: 'sipenta',
    number: '007',
    title: 'SIPENTA',
    subtitle: 'Automated Academic Scheduling System',
    category: 'development',
    status: 'Academic Team Project',

    description:
      'An integrated academic scheduling platform developed as a team project at Politeknik Negeri Semarang, combining academic data management, automated schedule optimization, and accessible scheduling information for administrators, lecturers, and students.',

    problem:
      'Manual academic scheduling is time-consuming and prone to conflicts involving lecturer availability, overlapping classes, classroom capacity, and teaching workload constraints.',

    solution:
      'Developing an integrated scheduling platform that centralizes academic master data and supports AI-based schedule optimization, manual scheduling adjustments, teaching preferences, schedule validation, and digital publication.',

    features: [
      'Automated AI-based academic schedule generation',

      'Manual drag-and-drop schedule management',

      'Scheduling conflict minimization',

      'Role-based access for administrators, lecturers, and students',

      'Academic master data management for study programs, classes, curricula, lecturers, courses, buildings, and classrooms',

      'Academic year and semester configuration',

      'Flexible time slot management with normal and Ramadan configurations',

      'Lecturer assignment and teaching preference management',

      'Teaching workload and academic credit verification',

      'Classroom capacity and utilization monitoring',

      'Schedule version management and publication',

      'Administrative dashboard with academic statistics',

      'Lecturer dashboard and personal teaching schedules',

      'Student schedule access with study program and class filtering',

      'Interactive grid and list schedule views',

      'Excel schedule export',

      'Responsive web and mobile interfaces',
    ],

    technologies: [
      'Next.js',
      'Flutter',
      'PostgreSQL',
      'Prisma ORM',
      'AI-based Scheduling',
      'UML',
      'Black Box Testing',
      'Software Engineering',
    ],

    image: 'projects/sipenta/cover.png',

    github: '',
    demo: '',
  },
]
