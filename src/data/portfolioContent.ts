import { CertificateCollection, PortfolioProfile, type CertificateDTO, type ProjectDTO, type SkillDTO, type TimelineDTO } from '../models/portfolio';

const asset = (path: string) => path;

export const profile = new PortfolioProfile({
  displayName: 'Eledy Jumawid',
  shortName: 'Eledy',
  role: 'Aspiring IoT Developer & Junior Web Developer',
  location: 'Philippines',
  email: 'your.email@example.com',
  phone: '+63 900 000 0000',
  heroImage: asset('/assets/profile/profile-event-photo.jpg'),
  tagline: 'Work-ready portfolio focused on IoT systems, web interfaces, technical documentation, and reliable project delivery.',
  introduction:
    'I am an emerging technology professional with hands-on experience in IoT-based laboratory safety monitoring, frontend interface design, project documentation, and product presentation. Through LabGuard, my capstone project, I developed practical skills in planning system workflows, presenting technical solutions, organizing project assets, and communicating results clearly. I am prepared to contribute to entry-level roles, internships, or project teams that value responsibility, continuous learning, and detail-oriented execution.',
  keywords: ['IoT Systems', 'Frontend Development', 'Technical Documentation', 'Project Presentation', 'Team Collaboration'],
  socials: [
    { label: 'GitHub', href: 'https://github.com/' },
    { label: 'LinkedIn', href: 'https://www.linkedin.com/' },
    { label: 'Facebook', href: 'https://www.facebook.com/' }
  ],
  stats: [
    { value: '01', label: 'Capstone system built' },
    { value: '07+', label: 'Credentials organized' },
    { value: '05', label: 'Project media assets' }
  ]
});

export const projects: ProjectDTO[] = [
  {
    title: 'LabGuard',
    eyebrow: 'Featured Capstone Case Study',
    summary: 'An IoT-enabled laboratory safety and monitoring system designed for safer, more organized laboratory operations.',
    description:
      'LabGuard is an intelligent laboratory safety and monitoring system designed to improve security, automation, and operational awareness in laboratory environments. The system integrates sensors, IoT devices, automated controls, monitoring dashboards, surveillance support, and real-time alert features so authorized personnel can respond to potential hazards faster and reduce constant manual checking.',
    image: asset('/assets/projects/labguard-login.png'),
    gallery: [
      asset('/assets/projects/labguard-login.png'),
      asset('/assets/projects/labguard-capstone-1.jpg'),
      asset('/assets/projects/labguard-capstone-2.jpg'),
      asset('/assets/projects/labguard-capstone-3.jpg'),
      asset('/assets/projects/labguard-capstone-4.jpg')
    ],
    tags: ['IoT', 'Sensors', 'Automation', 'Real-time Alerts', 'Laboratory Safety'],
    impact: [
      'Designed a safety-focused monitoring workflow for laboratory conditions.',
      'Organized project outputs into a presentable system case study.',
      'Built a user-facing interface concept for secure access and monitoring.',
      'Strengthened skills in technical documentation, testing, and team coordination.'
    ]
  },
  {
    title: 'Level App 2.0 Promotional Work',
    eyebrow: 'Recognition & Communication',
    summary: 'A certificate-backed project highlight showing presentation, promotional storytelling, and digital communication skills.',
    description:
      'This recognition highlights my ability to present a technology-related concept through structured messaging and polished promotional material. It supports my portfolio as evidence of communication skills, confidence in project pitching, and attention to how digital solutions are presented to an audience.',
    image: asset('/assets/certificates/level-app-2.0-2nd-place-promotional-video-.jpg'),
    gallery: [asset('/assets/certificates/level-app-2.0-2nd-place-promotional-video-.jpg'), asset('/assets/certificates/level-app-2.0-certificate.jpg')],
    tags: ['Presentation', 'Promotion', 'Digital Communication'],
    impact: ['Improved project pitching confidence.', 'Developed clearer storytelling for technology concepts.']
  }
];

const certificates: CertificateDTO[] = [
  {
    title: 'LabGuard Project Recognition',
    issuer: 'Capstone / Project Recognition',
    year: '2026',
    category: 'Capstone',
    image: asset('/assets/certificates/labguard-cert.jpg'),
    featured: true
  },
  {
    title: 'Capstone Exhibit 2026',
    issuer: 'Capstone Exhibit',
    year: '2026',
    category: 'Capstone',
    image: asset('/assets/certificates/capstone-exhibit-2026-certificate.jpg'),
    featured: true
  },
  {
    title: 'Level App 2.0 Certificate',
    issuer: 'Level App 2.0',
    year: '2026',
    category: 'Recognition',
    image: asset('/assets/certificates/level-app-2.0-certificate.jpg'),
    featured: true
  },
  {
    title: '2nd Place Promotional Video',
    issuer: 'Level App 2.0',
    year: '2026',
    category: 'Recognition',
    image: asset('/assets/certificates/level-app-2.0-2nd-place-promotional-video-.jpg'),
    featured: true
  },
  {
    title: 'On-the-Job Training Certificate',
    issuer: 'OJT / Workplace Exposure',
    year: '2026',
    category: 'Training',
    image: asset('/assets/certificates/ojt-cert.jpg')
  },
  {
    title: 'BINHI 2026 Certificate',
    issuer: 'BINHI 2026',
    year: '2026',
    category: 'Seminars',
    image: asset('/assets/certificates/binhi-2026-certificate.jpg')
  },
  {
    title: 'Additional Certificate File',
    issuer: 'Supporting Document',
    year: '2026',
    category: 'Documents',
    image: asset('/assets/certificates/capstone-exhibit-2026-certificate.jpg'),
    file: asset('/assets/certificates/eledy-jumawid-certificate.pdf')
  }
];

export const certificateCollection = new CertificateCollection(certificates);

export const skills: SkillDTO[] = [
  { name: 'IoT System Planning', level: 92, description: 'Planning device workflows, safety logic, monitoring features, and alert-based response processes.' },
  { name: 'Frontend Interface Design', level: 88, description: 'Creating clean, responsive, and user-friendly screens for web-based project presentations.' },
  { name: 'Technical Documentation', level: 90, description: 'Preparing clear project explanations, organized reports, diagrams, and supporting materials.' },
  { name: 'Presentation & Pitching', level: 86, description: 'Explaining project goals, system features, and outcomes with confidence and structure.' },
  { name: 'Team Collaboration', level: 89, description: 'Coordinating tasks, preparing exhibit materials, and supporting group project completion.' },
  { name: 'Professional Readiness', level: 87, description: 'Showing responsibility, willingness to learn, attention to detail, and readiness for workplace tasks.' }
];

export const timeline: TimelineDTO[] = [
  {
    date: '2026',
    title: 'Developed LabGuard as a capstone solution',
    description: 'Contributed to an IoT-based laboratory safety system focused on monitoring, alerts, environmental awareness, and secure access.'
  },
  {
    date: '2026',
    title: 'Prepared project materials for exhibit presentation',
    description: 'Organized visuals, certificates, project explanations, and a professional presentation flow for evaluators and visitors.'
  },
  {
    date: '2026',
    title: 'Built a work-ready portfolio identity',
    description: 'Converted academic outputs into a professional portfolio that highlights skills, proof of work, and career readiness.'
  }
];
