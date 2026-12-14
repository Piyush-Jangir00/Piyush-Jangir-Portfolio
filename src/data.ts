// ─────────────────────────────────────────────────────────────
//  EDIT ME — all portfolio content lives here.
//  Anything wrapped in [BRACKETS] is a placeholder to replace.
// ─────────────────────────────────────────────────────────────
export const profile = {
  name: 'Piyush Jangir',
  first: 'PIYUSH',
  last: 'JANGIR',
  role: 'AI/ML Engineer & Full-Stack Developer',
  tagline: 'Teaching machines to see, read and recommend.',
  location: 'New Delhi, India',
  timezone: 'Asia/Kolkata',
  email: 'jangidpiyush1155@gmail.com',
  phone: '+91 70116 38856',
  resume: 'Piyush_Jangir_Resume.pdf',
  status: 'Open to entry-level AI/ML roles',
  bio:
    'BCA graduate from Galgotias University with a deep interest in Artificial Intelligence and Machine Learning — building models that see, read and recommend, and the interfaces that make them useful.',
  intro: 'A BCA graduate building deep learning, NLP and recommendation systems — and the web interfaces around them.',
  statement:
    'I turn data into working intelligence — from CNNs that see and NLP that reads, to recommendation engines and the web interfaces people actually enjoy using.',
}

export const socials = [
  { label: 'LinkedIn', href: 'https://www.linkedin.com/in/piyushjangir00', icon: 'linkedin' as const },
  // [YOUR GITHUB] — paste your profile URL to activate
  { label: 'GitHub', href: '', icon: 'github' as const },
]

export const nav = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'work', label: 'Work' },
  { id: 'skills', label: 'Skills' },
  { id: 'journey', label: 'Journey' },
  { id: 'process', label: 'Process' },
  { id: 'feedback', label: 'Feedback' },
  { id: 'contact', label: 'Contact' },
]

export const facts = [
  { k: 'Based in', v: 'New Delhi, India' },
  { k: 'Education', v: 'BCA · Galgotias University · 2023—2026' },
  { k: 'Focus', v: 'AI / ML · NLP · Full-stack' },
  { k: 'Looking for', v: 'Entry-level AI/ML role' },
]

export type VisualKey = 'vision' | 'story' | 'rank' | 'graph'
export const projects: {
  no: string
  title: string
  kind: string
  desc: string
  points: string[]
  tags: string[]
  visual: VisualKey
  link: string
}[] = [
  {
    no: '01',
    title: 'Image Classification',
    kind: 'Deep Learning · Computer Vision',
    desc: 'A deep learning model that sorts images into predefined categories using Convolutional Neural Networks.',
    points: ['CNN architecture', 'Tuned with appropriate evaluation metrics'],
    tags: ['Python', 'CNN', 'TensorFlow'],
    visual: 'vision',
    link: '', // [PROJECT LINK]
  },
  {
    no: '02',
    title: 'Emotion-Aware Story Generator',
    kind: 'Generative AI · NLP',
    desc: 'An AI system that writes personalised narratives based on the emotion it detects in the user.',
    points: ['Emotion detection', 'Prompt generation', 'Automated text generation'],
    tags: ['NLP', 'Generative AI', 'LLM'],
    visual: 'story',
    link: '',
  },
  {
    no: '03',
    title: 'AI Recruitment & Resume Screening',
    kind: 'NLP · Text Classification',
    desc: 'Automates resume screening and candidate ranking by matching resumes against job descriptions.',
    points: ['Keyword extraction', 'Similarity analysis', 'Text classification'],
    tags: ['NLP', 'Python', 'scikit-learn'],
    visual: 'rank',
    link: '',
  },
  {
    no: '04',
    title: 'Movie Recommendation System',
    kind: 'Machine Learning · Recommenders',
    desc: 'A personalised recommender built on user and movie features, evaluated for relevance and refined for better personalisation.',
    points: ['Feature-based personalisation', 'Relevance evaluation'],
    tags: ['Python', 'Pandas', 'ML'],
    visual: 'graph',
    link: '',
  },
]

export const skills: { name: string; items: string[] }[] = [
  { name: 'Languages', items: ['Python', 'Java', 'C++', 'JavaScript', 'SQL'] },
  {
    name: 'AI / ML',
    items: ['TensorFlow', 'PyTorch', 'Scikit-learn', 'NumPy', 'Pandas', 'NLP', 'LSTM', 'Regression', 'Clustering', 'Time-series forecasting', 'EDA'],
  },
  {
    name: 'Data & Analytics',
    items: ['Data cleaning', 'Preprocessing', 'Feature engineering', 'Data visualization', 'Matplotlib', 'Seaborn', 'Power BI', 'MS Excel'],
  },
  {
    name: 'Web & AI Apps',
    items: ['HTML', 'CSS', 'React.js', 'Node.js', 'Express.js', 'Angular', 'PHP', 'Vite', 'MERN stack'],
  },
  { name: 'Databases', items: ['MySQL', 'MongoDB', 'DBMS'] },
  { name: 'Cloud & Tools', items: ['AWS', 'Azure', 'Git', 'GitHub', 'VS Code', 'Jupyter Notebook'] },
  { name: 'AI Platforms', items: ['ChatGPT', 'Gemini', 'Claude', 'Generative AI', 'LLM integration'] },
]

export const timeline: {
  when: string
  type: string
  title: string
  org: string
  body: string
  tags?: string[]
  placeholder?: boolean
  next?: boolean
}[] = [
  {
    when: '2023 — 2026',
    type: 'Education',
    title: 'Bachelor of Computer Applications',
    org: 'Galgotias University, Greater Noida',
    body: 'Core coursework in Computer Applications and IT. Learning Python, Java, HTML, CSS and the MERN stack, with foundations in AI, Machine Learning and Cybersecurity.',
  },
  {
    when: '[ADD DATE]',
    type: 'Virtual Internship',
    title: 'Python Full Stack',
    org: 'EduSkill',
    body: 'Hands-on virtual internship covering Python and full-stack development.',
    tags: ['Python', 'Full-Stack'],
    placeholder: true,
  },
  {
    when: '[ADD DATE]',
    type: 'Virtual Internship',
    title: 'AWS AI/ML',
    org: 'EduSkill',
    body: 'Hands-on virtual internship covering AWS cloud computing and AI/ML.',
    tags: ['AWS', 'Cloud', 'AI/ML'],
    placeholder: true,
  },
  {
    when: '[ADD DATE]',
    type: 'Hackathon',
    title: 'Generative AI Exchange Hackathon',
    org: 'Certificate of Participation',
    body: 'Participated as part of a team working with Generative AI.',
    tags: ['Generative AI', 'Teamwork'],
    placeholder: true,
  },
  {
    when: '[ADD DATE]',
    type: 'Certification',
    title: 'CCNA: Introduction to Networks',
    org: 'Cisco Networking Academy',
    body: 'Networking fundamentals certification.',
    placeholder: true,
  },
  {
    when: 'Next',
    type: 'Chapter',
    title: 'Your team, my first role',
    org: 'Entry-level AI/ML',
    body: 'Looking for a place to apply what I know, build industry-ready skills and contribute to innovative projects.',
    next: true,
  },
]

export const process = [
  { n: '01', t: 'Frame', d: 'Define the problem and what a good answer looks like — before a single line of model code.' },
  { n: '02', t: 'Explore', d: 'EDA, data cleaning, preprocessing and feature engineering. Understand the data first; it decides everything after.' },
  { n: '03', t: 'Build', d: 'Prototype in Python with TensorFlow, PyTorch or scikit-learn. Wrap it in a React / Node interface when people need to use it.' },
  { n: '04', t: 'Evaluate', d: 'Measure with appropriate evaluation metrics, iterate on what the numbers say, and document the result.' },
]

// ⚠ Placeholders only — replace with real, permissioned quotes. Nothing here is invented.
export const testimonials = [
  { quote: '[TESTIMONIAL — paste a real quote from a mentor, teammate, or client here.]', name: '[CLIENT NAME]', role: '[ROLE, COMPANY]' },
  { quote: '[TESTIMONIAL — one or two sentences on what it was like to work with you.]', name: '[CLIENT NAME]', role: '[ROLE, COMPANY]' },
  { quote: '[TESTIMONIAL — mention a specific project, outcome, or strength.]', name: '[CLIENT NAME]', role: '[ROLE, COMPANY]' },
]
