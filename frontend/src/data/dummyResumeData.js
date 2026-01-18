export const dummyResumeData = {
  personalInfo: {
    fullName: 'John Doe',
    email: 'john.doe@email.com',
    phone: '+1 (555) 123-4567',
    location: 'San Francisco, CA',
    linkedin: 'linkedin.com/in/johndoe',
    github: 'github.com/johndoe',
    portfolio: 'johndoe.dev',
  },
  summary: 'Experienced software engineer with 5+ years of expertise in full-stack development. Proven track record of building scalable web applications and leading development teams. Passionate about creating efficient solutions and mentoring junior developers.',
  education: [
    {
      degree: 'Bachelor of Science in Computer Science',
      institution: 'University of California, Berkeley',
      location: 'Berkeley, CA',
      graduationDate: 'May 2018',
      gpa: '3.8/4.0',
    },
  ],
  experience: [
    {
      title: 'Senior Software Engineer',
      company: 'Tech Solutions Inc.',
      location: 'San Francisco, CA',
      startDate: 'Jan 2021',
      endDate: 'Present',
      responsibilities: [
        'Led development of microservices architecture serving 1M+ daily users',
        'Mentored team of 5 junior developers and conducted code reviews',
        'Reduced application load time by 40% through optimization',
        'Implemented CI/CD pipeline reducing deployment time by 60%',
      ],
    },
    {
      title: 'Software Engineer',
      company: 'StartupXYZ',
      location: 'San Jose, CA',
      startDate: 'Jun 2018',
      endDate: 'Dec 2020',
      responsibilities: [
        'Developed RESTful APIs using Node.js and Express',
        'Built responsive front-end interfaces with React',
        'Collaborated with cross-functional teams in Agile environment',
        'Improved database query performance by 50%',
      ],
    },
  ],
  projects: [
    {
      name: 'E-Commerce Platform',
      description: 'Full-stack e-commerce solution with payment integration',
      technologies: ['React', 'Node.js', 'MongoDB', 'Stripe'],
      achievements: [
        'Implemented secure payment processing',
        'Built admin dashboard for inventory management',
        'Integrated email notifications for orders',
      ],
    },
    {
      name: 'Task Management App',
      description: 'Collaborative task management tool with real-time updates',
      technologies: ['React', 'Firebase', 'Tailwind CSS'],
      achievements: [
        'Real-time collaboration using WebSockets',
        'Drag-and-drop interface for task organization',
        'Mobile-responsive design',
      ],
    },
  ],
  skills: {
    technical: ['JavaScript', 'TypeScript', 'Python', 'React', 'Node.js', 'Express', 'MongoDB', 'PostgreSQL', 'AWS', 'Docker', 'Git'],
    soft: ['Team Leadership', 'Problem Solving', 'Communication', 'Agile/Scrum', 'Code Review'],
  },
  certifications: [
    {
      name: 'AWS Certified Developer',
      issuer: 'Amazon Web Services',
      date: 'March 2022',
    },
  ],
};

export const dummyJDAnalysis = {
  roleTitle: 'Senior Full Stack Developer',
  requiredSkills: [
    'JavaScript',
    'React',
    'Node.js',
    'TypeScript',
    'MongoDB',
    'AWS',
    'Docker',
    'REST APIs',
    'Git',
    'Agile',
  ],
  experienceLevel: '5+ years',
  educationRequired: 'Bachelor\'s degree in Computer Science or related field',
  summary: 'Seeking an experienced full-stack developer to join our engineering team. The ideal candidate will have strong expertise in React and Node.js, with experience building scalable web applications.',
};

export const dummySkillGap = {
  matchedSkills: [
    'JavaScript',
    'React',
    'Node.js',
    'MongoDB',
    'AWS',
    'Git',
  ],
  missingSkills: [
    'TypeScript',
    'Docker',
    'REST APIs',
    'Agile',
  ],
  matchPercentage: 60,
  recommendations: [
    'Consider taking a TypeScript course to strengthen your skillset',
    'Gain Docker certification to enhance DevOps knowledge',
    'Practice building REST APIs through personal projects',
    'Familiarize yourself with Agile methodologies',
  ],
};

export const dummyInterviewQuestions = {
  technical: [
    {
      question: 'Explain the difference between var, let, and const in JavaScript.',
      category: 'JavaScript Fundamentals',
    },
    {
      question: 'What are React Hooks and why were they introduced?',
      category: 'React',
    },
    {
      question: 'How does the event loop work in Node.js?',
      category: 'Node.js',
    },
    {
      question: 'Explain the concept of RESTful APIs and HTTP methods.',
      category: 'Web Development',
    },
    {
      question: 'What is the difference between SQL and NoSQL databases?',
      category: 'Database',
    },
    {
      question: 'How do you handle asynchronous operations in JavaScript?',
      category: 'JavaScript',
    },
    {
      question: 'Explain the virtual DOM in React.',
      category: 'React',
    },
    {
      question: 'What is middleware in Express.js?',
      category: 'Node.js',
    },
  ],
  behavioral: [
    {
      question: 'Tell me about a time when you had to debug a difficult issue.',
      category: 'Problem Solving',
    },
    {
      question: 'Describe a situation where you had to work with a difficult team member.',
      category: 'Teamwork',
    },
    {
      question: 'How do you prioritize tasks when working on multiple projects?',
      category: 'Time Management',
    },
    {
      question: 'Tell me about a time you failed and what you learned from it.',
      category: 'Growth Mindset',
    },
    {
      question: 'How do you stay updated with new technologies?',
      category: 'Continuous Learning',
    },
    {
      question: 'Describe a project you are most proud of and why.',
      category: 'Achievements',
    },
  ],
};
