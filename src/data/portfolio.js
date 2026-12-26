// ─────────────────────────────────────────────────────────────────────────────
// PORTFOLIO CONTENT
// Edit the text in this file to update the website. No component changes needed.
// Only verified details are stored here — please do not add unverified claims.
// ─────────────────────────────────────────────────────────────────────────────

export const navigation = [
  { label: 'Home', to: '/' },
  { label: 'About', to: '/about' },
  { label: 'Research', to: '/research' },
  { label: 'Experience', to: '/experience' },
  { label: 'Skills & Achievements', to: '/skills' },
  { label: 'Contact', to: '/contact' },
];

export const pageMeta = {
  '/': {
    title: 'Fatima Muqddas | Chemistry Graduate, Researcher & Laboratory Professional',
    description:
      'Academic portfolio of Fatima Muqddas — Chemistry graduate, researcher and laboratory professional. Explore her publication, research interests, experience and achievements.',
  },
  '/about': {
    title: 'About | Fatima Muqddas',
    description:
      'Learn about Fatima Muqddas: BSc Chemistry graduate from the University of Okara, with research, laboratory, teaching and industrial testing experience.',
  },
  '/research': {
    title: 'Research & Publication | Fatima Muqddas',
    description:
      'Explore Fatima Muqddas’s journal publication on dye adsorption using Cu-doped Fe₂O₃ nanoparticles and her research interests in sustainable chemistry.',
  },
  '/experience': {
    title: 'Experience | Fatima Muqddas',
    description:
      'Academic projects and laboratory work of Fatima Muqddas — edible oil analysis, fingerprint detection, Soxhlet extraction and conductometric titration.',
  },
  '/skills': {
    title: 'Skills & Achievements | Fatima Muqddas',
    description:
      'Technical and professional skills, scholarships, activities and languages of Fatima Muqddas.',
  },
  '/contact': {
    title: 'Contact | Fatima Muqddas',
    description: 'Get in touch with Fatima Muqddas by email, WhatsApp or the contact form.',
  },
};

export const profile = {
  name: 'Fatima Muqddas',
  firstName: 'Fatima',
  lastName: 'Muqddas',
  title: 'Chemistry Graduate | Researcher | Laboratory Professional',
  shortTitle: 'Chemistry Graduate & Researcher',
  email: 'fatimamuqddas786@gmail.com',
  phoneDisplay: '+92 305 4938930',
  phoneHref: 'tel:+923054938930',
  whatsappUrl:
    'https://wa.me/923054938930?text=Hello%20Fatima%2C%20I%20would%20like%20to%20connect%20about%20a%20research%20opportunity.',
  location: 'Lahore, Pakistan',
  availability: "Open to Master's research opportunities",
  heroIntro:
    'A motivated Chemistry graduate with research, laboratory, teaching and industrial testing experience, with interests spanning nanomaterials, environmental chemistry, wastewater treatment and sustainable textile processing.',
  professionalProfile:
    'Motivated Chemistry graduate with research, laboratory, teaching and industrial testing experience. Research interests include nanomaterials, environmental chemistry, wastewater treatment, analytical chemistry and sustainable textile processing.',
  profileSupport:
    'From evaluating edible oils and analysing fingerprints to inspecting fabrics and teaching Chemistry, each role has strengthened the same habits: careful observation, reliable documentation and clear communication. I am now seeking a research-focused Master’s opportunity where I can build on this foundation.',
  careerObjective:
    'Seeking a research-focused Master’s opportunity in Chemistry, Analytical Chemistry, Environmental Chemistry, Materials Chemistry or a related field. Interested in research, innovation, wastewater treatment, nanotechnology and environmental sustainability.',
  targetFields: [
    'Chemistry',
    'Analytical Chemistry',
    'Environmental Chemistry',
    'Materials Chemistry',
    'Related field',
  ],
  drivers: ['Research', 'Innovation', 'Wastewater treatment', 'Nanotechnology', 'Environmental sustainability'],
  futureGoals:
    'Develop advanced research expertise, contribute to sustainable chemical technologies, wastewater treatment and nanotechnology, and support scientific and environmental development in Pakistan.',
  languages: [
    { name: 'Urdu', level: 'Native', code: 'Ur' },
    { name: 'English', level: 'Working Proficiency', code: 'En' },
  ],
};

export const education = {
  degree: 'BSc Chemistry',
  institution: 'University of Okara',
  location: 'Pakistan',
  period: 'November 2021 – July 2025',
  cgpa: '3.58 / 4.00',
  cgpaValue: 3.58,
  cgpaMax: 4.0,
  major: 'Analytical Chemistry',
  coursework: [
    'Advanced Separation Techniques',
    'Spectroscopic Techniques',
    'Luminescence Spectroscopy',
    'Thermal Methods of Analysis',
    'Electroanalytical Techniques',
  ],
};

export const publication = {
  title:
    'Adsorption of Dye Using Cu-Doped Fe₂O₃ Nanoparticles: An Innovative Approach for Effective Wastewater Treatment',
  authors:
    'Sana Shahid, Muhammad Ikrama Shoukat, Hafiz Salman Tayyab, Naheed Sharif, Fatima Muqddas and others',
  journal: 'Scholar Academic Journal of Biosciences',
  year: '2025',
  volume: '13',
  issue: '7',
  pages: '1010–1037',
  doi: '10.36347/sajb.2025.v13i07.014',
  doiUrl: 'https://doi.org/10.36347/sajb.2025.v13i07.014',
  summary:
    'Research on copper-doped iron oxide nanoparticles for dye adsorption and wastewater treatment.',
  focus: [
    { label: 'Material', value: 'Cu-doped Fe₂O₃ nanoparticles' },
    { label: 'Process', value: 'Dye adsorption' },
    { label: 'Application', value: 'Wastewater treatment' },
  ],
};

export const researchInterests = [
  {
    id: 'nanomaterials',
    title: 'Nanomaterial synthesis and characterization',
    blurb: 'Designing and analysing functional nanomaterials for applied chemistry.',
    icon: 'atom',
    featured: true,
  },
  {
    id: 'environmental',
    title: 'Environmental chemistry and wastewater treatment',
    blurb: 'Chemistry-led approaches to cleaner water and a healthier environment.',
    icon: 'droplets',
    featured: true,
  },
  {
    id: 'dye-removal',
    title: 'Dye removal from textile wastewater',
    blurb: 'Targeting colour pollution in textile wastewater.',
    icon: 'waves',
    featured: true,
  },
  {
    id: 'analytical-methods',
    title: 'Analytical method development',
    blurb: 'Building reliable measurement approaches for chemical analysis.',
    icon: 'microscope',
    featured: false,
  },
  {
    id: 'electroanalytical',
    title: 'Electroanalytical chemistry',
    blurb: 'Exploring electrochemical approaches to chemical measurement.',
    icon: 'zap',
    featured: false,
  },
  {
    id: 'nano-textiles',
    title: 'Nanotechnology for functional textiles',
    blurb: 'Exploring how nanomaterials can add function to textiles.',
    icon: 'layers',
    featured: false,
  },
  {
    id: 'sustainable-textiles',
    title: 'Sustainable and eco-friendly textile processing',
    blurb: 'Advancing greener, more responsible practices in textile processing.',
    icon: 'leaf',
    featured: true,
  },
];

export const technicalSkills = [
  {
    id: 'laboratory',
    group: 'Laboratory & analytical',
    countLabel: '05 techniques',
    icon: 'flask-conical',
    theme: 'dark',
    items: [
      { name: 'UV–Visible Spectroscopy', icon: 'sun' },
      { name: 'Flame Photometer', icon: 'flame' },
      { name: 'Soxhlet Apparatus', icon: 'flask-round' },
      { name: 'Laboratory Testing', icon: 'clipboard-check' },
      { name: 'Sample Preparation', icon: 'test-tube' },
    ],
  },
  {
    id: 'digital',
    group: 'Documentation & design',
    countLabel: '05 tools',
    icon: 'monitor',
    theme: 'light',
    items: [
      { name: 'MS Office', icon: 'file-spreadsheet' },
      { name: 'ChemDraw', icon: 'hexagon' },
      { name: 'EndNote', icon: 'book-marked' },
      { name: 'Canva', icon: 'palette' },
      { name: 'Photoshop', icon: 'image' },
    ],
  },
];

export const professionalSkills = [
  { name: 'Research and Data Analysis', icon: 'bar-chart' },
  { name: 'Academic Writing', icon: 'pen-line' },
  { name: 'Time Management', icon: 'clock' },
  { name: 'Teamwork', icon: 'users' },
  { name: 'Communication', icon: 'message-square' },
  { name: 'Presentation', icon: 'presentation' },
  { name: 'Problem Solving', icon: 'lightbulb' },
];

export const projects = {
  date: '05/07/2025 – 10/07/2025',
  items: [
    {
      id: 'ester-value',
      title: 'Evaluation of Ester Value in Edible Oil',
      icon: 'flask-conical',
    },
    {
      id: 'iodine-value',
      title: 'Evaluation of Iodine Value of Edible Oils',
      icon: 'droplets',
    },
    {
      id: 'fingerprint-analysis',
      title: 'Fingerprint Analysis by AgNO3 and Iodine Vapor Method',
      icon: 'fingerprint',
    },
    {
      id: 'soxhlet-extraction',
      title: 'Extraction of Oil from Sunflower Seeds Using Soxhlet Apparatus',
      icon: 'beaker',
    },
    {
      id: 'conductometric-titration',
      title: 'Conductometric Titration',
      icon: 'zap',
      items: ['Strong acid vs. strong base', 'Mixtures', 'BaCl2 vs. Na2SO4'],
    },
  ],
};

export const achievements = [
  { title: 'PEEF Scholarship', type: 'Scholarship', icon: 'graduation-cap' },
  { title: 'University of Okara Merit Scholarship', type: 'Merit scholarship', icon: 'award' },
  { title: 'Alkhidmat Foundation Merit Scholarship', type: 'Merit scholarship', icon: 'heart-handshake' },
  { title: 'Prime Minister’s Laptop Scheme', type: 'Achievement', icon: 'laptop' },
];

export const activities = [
  {
    title: 'Environmental Watch Society',
    organization: 'University of Okara',
    icon: 'sprout',
  },
];

export const cv = {
  // No CV file exists yet. To publish the real CV:
  // 1. Save it as public/cv/Fatima-Muqddas-CV.pdf
  // 2. Set available to true below.
  available: false,
  url: '/cv/Fatima-Muqddas-CV.pdf',
  filename: 'Fatima-Muqddas-CV.pdf',
  targetPath: 'public/cv/Fatima-Muqddas-CV.pdf',
};
