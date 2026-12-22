export const profile = {
  email: 'poojakhedhar@gmail.com',
  github: 'https://github.com/bypooja',
  linkedin: 'https://www.linkedin.com/in/pooja-80983533a',
  currently: {
    building: 'Skin Decor’s doctor and admin portals',
    learning: 'Data structures and algorithms',
  },
}

export const roles = ['Full Stack Developer', 'AI / Computer Vision', 'Python & JavaScript']

export const projects = [
  {
    id: 'smaran',
    title: 'SMARAN',
    category: 'Cognitive wellness',
    problem:
      'Seniors with memory loss need activities they can navigate independently. Family caregivers need a way to follow their progress.',
    build:
      'I built the frontend and admin panel for our Smart India Hackathon team. Seniors get memory games, voice reminders and adjustable text. Caregivers can follow cognitive trends. I integrated both views with our APIs and AI model.',
    stack: ['Next.js', 'React', 'Python', 'FastAPI'],
    metric: '5 languages · 93/100 Lighthouse accessibility',
    live: 'https://smaran-rose.vercel.app/',
    repo: 'smaran',
  },
  {
    id: 'attendance',
    title: 'Face Attendance',
    category: 'Computer vision',
    problem:
      'Tracking employee check-ins by hand makes it hard to spot late arrivals or review an unrecognized face.',
    build:
      'I connected face recognition to an attendance dashboard. Teams can enroll employees, review alerts, see weekly trends and export attendance records.',
    stack: ['React', 'FastAPI', 'Python', 'YOLO'],
    metric: 'Tested with 10–15 people',
    repo: 'face-attendance-',
  },
  {
    id: 'skin',
    title: 'AI Skin Analysis',
    category: 'Computer vision · Web app',
    problem:
      'Getting a skin-type estimate from a photo can mean handing over a personal image to a service that keeps a copy.',
    build:
      'I built a React and TypeScript web app that estimates skin type, suggests a seasonal color palette and offers non-medical routine tips. FastAPI processes each photo in memory using MediaPipe and PyTorch.',
    stack: ['React', 'TypeScript', 'FastAPI', 'MediaPipe', 'PyTorch'],
    metric: '0 photos or results stored on the server',
    repo: 'AI-Skin-Analysis',
  },
  {
    id: 'clinic',
    title: 'Centre for Special Surgery',
    category: 'Healthcare website',
    problem:
      'Someone with a painful wrist may know their symptoms without knowing which kind of specialist to see.',
    build:
      'I developed and deployed the clinic website for its launch. Patients can browse symptoms by body area, explore the surgeon’s specialties and book a visit.',
    stack: ['React', 'Next.js', 'Node.js', 'PostgreSQL'],
    metric: '98/100 Lighthouse performance · 100/100 SEO',
    live: 'https://www.centreforspecialsurgery.com/',
  },
  {
    id: 'decor',
    title: 'Skin Decor',
    category: 'Clinic operations',
    problem:
      'The clinic needed working tools for doctors and administrators, plus a move away from its private VPS.',
    build:
      'I developed the doctor and admin portals and migrated the website to GoDaddy cPanel. I continue to maintain the code and handle deployments.',
    stack: ['PHP', 'MySQL', 'cPanel'],
    metric: '2 staff portals maintained',
    live: 'https://skindecor.in/',
  },
  {
    id: 'cattle',
    title: 'Cattle Breed Analyzer',
    category: 'Deep learning',
    problem: 'A breed label alone tells a farmer little about an animal’s current physical condition.',
    build:
      'I trained two ResNet-18 classifiers and served them through one Flask API. Each photo returns an Indian cattle breed and a body condition estimate, with confidence scores for both.',
    stack: ['Python', 'PyTorch', 'ResNet-18', 'Flask'],
    metric: '12 breeds and 3 body conditions',
    repo: 'Cattle-breed',
  },
]

export const experience = [
  {
    role: 'Freelance Full Stack Developer',
    company: 'Skin Décor & Centre for Special Surgery',
    dates: 'Aug – Oct 2026',
    detail:
      'I launched the surgery clinic’s website in 2–3 weeks. I built Skin Décor’s doctor and admin portals, moved its PHP and MySQL site to GoDaddy cPanel, and continue to handle updates and deployments.',
  },
  {
    role: 'Full Stack Developer Intern',
    company: 'Aashita Technosoft',
    dates: 'Dec 2025 – Jun 2026',
    detail:
      'Through Kayease Global Solutions, I built product pages, took over and completed an unfinished integration, fixed bugs and wrote Python scripts to collect web data.',
  },
  {
    role: 'SEO Content Writer Intern',
    company: 'IT Heartz',
    dates: 'Dec 2025 – Jul 2026',
    detail:
      'I researched search terms and wrote blog posts for the company and its clients while working part-time remotely.',
  },
  {
    role: 'Google Student Ambassador',
    company: 'Google Gemini Program',
    dates: 'Aug 2025 – Jan 2026',
    detail:
      'I led campus workshops that helped students explore AI tools and learn how to use Google Gemini.',
  },
  {
    role: 'Data Analytics Intern',
    company: 'Cognifyz Technologies',
    dates: 'May – Jun 2025',
    detail:
      'I explored raw datasets in Python and used Tableau to turn the findings into interactive dashboards and visual reports.',
  },
]

// Each category has four featured tools plus related skills from the résumé.
export const skills = [
  {
    name: 'Frontend',
    tools: [
      [
        'React',
        'react',
        'I built the Face Attendance dashboard and the AI Skin Analysis interface with React.',
      ],
      [
        'Next.js',
        'nextdotjs',
        'I used Next.js for the Centre for Special Surgery site and SMARAN’s patient and caregiver views.',
      ],
      [
        'TypeScript',
        'typescript',
        'In AI Skin Analysis, I check the shape of each API result before displaying the palette and skin-type estimate.',
      ],
      [
        'JavaScript',
        'javascript',
        'JavaScript powers this lab’s role switcher, simulated face scan and sound controls.',
      ],
    ],
    more: ['HTML', 'CSS', 'Tailwind CSS', 'Vite', 'Framer Motion'],
  },
  {
    name: 'Backend & APIs',
    tools: [
      [
        'Python',
        'python',
        'I used Python for image analysis and wrote data collection scripts during my internship.',
      ],
      [
        'FastAPI',
        'fastapi',
        'My FastAPI endpoint analyzes a photo in memory and returns skin-type and color estimates.',
      ],
      [
        'Node.js',
        'nodedotjs',
        'I used Node.js alongside React and PostgreSQL for Centre for Special Surgery.',
      ],
      ['PHP', 'php', 'I use PHP to maintain Skin Décor’s doctor and admin portals.'],
    ],
    more: ['Express', 'REST APIs', 'JWT', 'Role-based access', 'Web scraping'],
  },
  {
    name: 'Databases',
    tools: [
      ['PostgreSQL', 'postgresql', 'I used PostgreSQL for the Centre for Special Surgery website.'],
      [
        'MySQL',
        'mysql',
        'I migrated Skin Décor’s MySQL database when moving the site to GoDaddy cPanel.',
      ],
      ['SQLite', 'sqlite', 'My Face Attendance capstone used SQLite for employee and check-in records.'],
      [
        'MongoDB',
        'mongodb',
        'I use MongoDB’s document model to work with records whose fields can vary.',
      ],
    ],
    more: ['SQL', 'Supabase'],
  },
  {
    name: 'Data & AI',
    tools: [
      [
        'OpenCV',
        'opencv',
        'I use OpenCV for image processing in my computer vision projects, including AI Skin Analysis.',
      ],
      [
        'PyTorch',
        'pytorch',
        'I used two ResNet-18 classifiers for cattle breed and body condition estimates.',
      ],
      [
        'MediaPipe',
        'mediapipe',
        'I use face landmarks to locate and crop a face before the skin-type model runs.',
      ],
      [
        'Jupyter',
        'jupyter',
        'I use notebooks for exploratory analysis and to test image classification ideas.',
      ],
    ],
    more: ['YOLO', 'ArcFace', 'Tableau', 'EDA', 'Advanced Excel'],
  },
  {
    name: 'Deployment & tools',
    tools: [
      ['Vercel', 'vercel', 'I deployed the Centre for Special Surgery and SMARAN frontends on Vercel.'],
      ['Render', 'render', 'I used Render to deploy the backend for Centre for Special Surgery.'],
      [
        'cPanel',
        'cpanel',
        'I moved Skin Décor from a private VPS to GoDaddy cPanel and continue to manage releases.',
      ],
      [
        'Postman',
        'postman',
        'I test API requests and responses in Postman before connecting them to the frontend.',
      ],
    ],
    more: ['Lighthouse', 'Figma', 'VS Code', 'Website migration'],
  },
]

export const tracks = [
  {
    artist: 'AUR',
    title: 'Tu hai kahan',
    id: '1712068013',
    link: 'https://music.apple.com/in/album/tu-hai-kahan/1712068010?i=1712068013',
    preview:
      'https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/6e/6d/38/6e6d38e9-e923-34e4-8301-3209cb7e536c/mzaf_11164922486256896640.plus.aac.p.m4a',
  },
  {
    artist: 'Banjaare',
    title: 'Bairan',
    id: '1879493592',
    link: 'https://music.apple.com/in/album/bairan/1879493321?i=1879493592',
    preview:
      'https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/0c/d8/56/0cd85678-5b5b-4b2b-a2e6-86c9a73b5384/mzaf_89108539719013236.plus.aac.p.m4a',
  },
]
