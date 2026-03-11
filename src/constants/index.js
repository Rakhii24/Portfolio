export const navLinks = [
  {
    id: 1,
    name: 'Home',
    href: '#home',
  },
  {
    id: 2,
    name: 'About',
    href: '#about',
  },
  {
    id: 3,
    name: 'Work',
    href: '#work',
  },
  {
    id: 4,
    name: 'Contact',
    href: '#contact',
  },
];

export const clientReviews = [
  {
    id: 1,
    name: 'Dr. Deepika Patil',
    position: 'Head Of Deapartment',
    img: 'assets/review1.png',
    review:
      'Rakhi’s attention to detail and problem-solving skills in AI-based projects are outstanding. Her work on the Fake News Detection model showcased deep technical knowledge and creativity.',
  },
  {
    id: 2,
    name: 'Nilesh Sabnis ',
    position: 'NSS Camp Teacher',
    img: 'assets/review2.png',
    review:
      'Rakhi has shown exceptional dedication and leadership during the NSS camp. Her ability to organize community activities, motivate fellow volunteers, and contribute to social causes is truly commendable. She actively participated in awareness programs, tree plantation drives, and rural development initiatives',
  },
  {
    id: 3,
    name: 'Sakshi Desai',
    position: 'Classmate',
    img: 'assets/review3.png',
    review:
      'Working with Rakhi on our Customer Churn Prediction project was an amazing experience. Her ability to analyze data and optimize models helped us improve accuracy significantly.',
  },
  {
    id: 4,
    name: 'Vanraj Desai',
    position: 'Classmate',
    img: 'assets/review4.png',
    review:
      'Rakhi is one of the most hardworking and talented individuals I have worked with. Her ability to grasp complex concepts quickly and apply them in real-world projects is impressive. Whether it’s coding, data science, or ethical hacking, she always brings innovative solutions to the table. Her leadership skills, teamwork, and problem-solving mindset make her an inspiration for our peers. I’ve personally learned a lot from her, and she always pushes the team towards excellence',
  },
];

export const myProjects = [
  {
    title: 'Personal Portfolio Website',
    desc: 'A 3D developer portfolio showcasing my projects, work experience, and contact information in an interactive format.',
    subdesc:
      'Built using React, Vite, Tailwind CSS, Three.js, React Three Fiber, and GSAP to deliver smooth animations and responsive UI.',
    href: 'https://github.com/Rakhii24/Portfolio.git',
    texture: '/textures/project/project5.mp4',
    logo: '/assets/project-logo5.png',
    logoStyle: {
      backgroundColor: '#1C1A43',
      border: '0.2px solid #252262',
      boxShadow: '0px 0px 60px 0px #635BFF4D',
    },
    spotlight: '/assets/spotlight5.png',
    tags: [
      {
        id: 1,
        name: 'React',
        path: '/assets/react.svg',
      },
      {
        id: 2,
        name: 'Three.js',
        path: '/assets/terminal.png',
      },
      {
        id: 3,
        name: 'TailwindCSS',
        path: '/assets/tailwindcss.png',
      },
      {
        id: 4,
        name: 'GSAP',
        path: '/assets/framer.png',
      },
    ],
  },
  {
    title: 'DeepSentGuard - NLP Emotion and Hate Speech Detection',
    desc: 'DeepSentGuard is an NLP-based system that detects emotions and hate speech from text messages.',
    subdesc:
      'Built with Word2Vec embeddings and a BiLSTM model, it classifies text with around 88% accuracy and is integrated into a Telegram bot for real-time analysis and supportive responses.',
    href: 'https://github.com/Rakhii24/DeepSentGuard',
    texture: '/textures/project/project1.mp4',
    logo: '/assets/project-logo1.png',
    logoStyle: {
      backgroundColor: '#2A1816',
      border: '0.2px solid #36201D',
      boxShadow: '0px 0px 60px 0px #AA3C304D',
    },
    spotlight: '/assets/spotlight1.png',
    tags: [
      {
        id: 1,
        name: 'Python',
        path: '/assets/terminal.png',
      },
      {
        id: 2,
        name: 'NLP',
        path: 'assets/tailwindcss.png',
      },
      {
        id: 3,
        name: 'BiLSTM',
        path: '/assets/typescript.png',
      },
      {
        id: 4,
        name: 'Telegram Bot',
        path: '/assets/framer.png',
      },
    ],
  },
  {
    title: 'EduMentor AI - AI Tutor for JEE and NEET',
    desc: 'EduMentor AI is a RAG-based tutoring system designed for JEE and NEET preparation.',
    subdesc:
      'It performs semantic search over study PDFs using FAISS and generates structured answers with Google Gemini, delivered through an interactive Streamlit app.',
    href: 'https://github.com/Rakhii24/Edu-Track-AI',
    texture: '/textures/project/project2.mp4',
    logo: '/assets/project-logo2.png',
    logoStyle: {
      backgroundColor: '#13202F',
      border: '0.2px solid #17293E',
      boxShadow: '0px 0px 60px 0px #2F6DB54D',
    },
    spotlight: '/assets/spotlight2.png',
    tags: [
      {
        id: 1,
        name: 'RAG',
        path: '/assets/react.svg',
      },
      {
        id: 2,
        name: 'FAISS',
        path: 'assets/tailwindcss.png',
      },
      {
        id: 3,
        name: 'Gemini',
        path: '/assets/typescript.png',
      },
      {
        id: 4,
        name: 'Streamlit',
        path: '/assets/framer.png',
      },
    ],
  },
  {
    title: 'Health Care Prediction System',
    desc: 'The Healthcare Prediction System is an AI-powered solution designed to analyze medical data, predict diseases, and assist in early diagnosis.',
    subdesc:
      'Using Machine Learning and Deep Learning, this system helps healthcare professionals and individuals make informed decisions by identifying potential health risks based on symptoms, medical history, and patient data.',
    href: 'https://github.com/Rakhii24/health_care_analysis',
    texture: '/textures/project/project3.mp4',
    logo: '/assets/project-logo3.png',
    logoStyle: {
      backgroundColor: '#60f5a1',
      background:
        'linear-gradient(0deg, #60F5A150, #60F5A150), linear-gradient(180deg, rgba(255, 255, 255, 0.9) 0%, rgba(208, 213, 221, 0.8) 100%)',
      border: '0.2px solid rgba(208, 213, 221, 1)',
      boxShadow: '0px 0px 60px 0px rgba(35, 131, 96, 0.3)',
    },
    spotlight: '/assets/spotlight3.png',
    tags: [
      {
        id: 1,
        name: 'React.js',
        path: '/assets/react.svg',
      },
      {
        id: 2,
        name: 'TailwindCSS',
        path: 'assets/tailwindcss.png',
      },
      {
        id: 3,
        name: 'TypeScript',
        path: '/assets/typescript.png',
      },
      {
        id: 4,
        name: 'Framer Motion',
        path: '/assets/framer.png',
      },
    ],
  },
  {
    title: 'NyaySetu - Explainable AI for Legal Case Prioritization',
    desc: 'NyaySetu is an explainable AI system that analyzes judicial case records to predict case priority and legal impact.',
    subdesc:
      'Trained on over 1000 case records, it highlights top contributing factors for every prediction to reduce manual review effort and improve transparency in decision-making.',
    href: 'https://github.com/Raj4884/NyaySetu',
    texture: '/textures/project/project4.mp4',
    logo: '/assets/project-logo4.png',
    logoStyle: {
      backgroundColor: '#0E1F38',
      border: '0.2px solid #0E2D58',
      boxShadow: '0px 0px 60px 0px #2F67B64D',
    },
    spotlight: '/assets/spotlight4.png',
    tags: [
      {
        id: 1,
        name: 'Explainable AI',
        path: '/assets/react.svg',
      },
      {
        id: 2,
        name: 'Machine Learning',
        path: 'assets/tailwindcss.png',
      },
      {
        id: 3,
        name: 'Judicial Analytics',
        path: '/assets/typescript.png',
      },
      {
        id: 4,
        name: 'Decision Support',
        path: '/assets/framer.png',
      },
    ],
  },
];

export const calculateSizes = (isSmall, isMobile, isTablet) => {
  return {
    deskScale: isSmall ? 0.05 : isMobile ? 0.06 : 0.065,
    deskPosition: isMobile ? [0.5, -4.5, 0] : [0.25, -5.5, 0],
    cubePosition: isSmall ? [4, -5, 0] : isMobile ? [5, -5, 0] : isTablet ? [5, -5, 0] : [9, -5.5, 0],
    reactLogoPosition: isSmall ? [3, 4, 0] : isMobile ? [5, 4, 0] : isTablet ? [5, 4, 0] : [12, 3, 0],
    ringPosition: isSmall ? [-5, 7, 0] : isMobile ? [-10, 10, 0] : isTablet ? [-12, 10, 0] : [-24, 10, 0],
    targetPosition: isSmall ? [-5, -10, -10] : isMobile ? [-9, -10, -10] : isTablet ? [-11, -7, -10] : [-13, -13, -10],
  };
};

export const workExperiences = [
  {
    id: 1,
    name: 'Tata Motors',
    pos: 'AI/ML Intern',
    duration: 'Present',
    points: [
      'Working on a Digital Twin project for oil filling machines to monitor machine operations in real time.',
      'Integrating multiple PLC systems with databases to collect and process live machine data.',
      'Monitoring 100+ machine parameters to support better performance tracking.',
      'Assisting in testing, debugging, and troubleshooting automated systems.',
      'Supporting the team in maintaining high system reliability and uptime.',
      'Gaining hands-on experience with industrial automation and real-time data monitoring.',
    ],
    icon: '/assets/jsm-logo.png',
    animation: 'salute',
  },
];
