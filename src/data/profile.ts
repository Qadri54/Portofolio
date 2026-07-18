import type { ImageMetadata } from 'astro';

import portrait from '../assets/portrait.jpg';
import hmpsChairmanAward from '../assets/certs/hmps-chairman-award.jpg';
import mentoringCommittee from '../assets/certs/mentoring-committee.jpg';
import pertaminaAppreciation from '../assets/certs/pertamina-appreciation.jpg';

/* ---------------------------------------------------------------------------
   Every string rendered anywhere on the page originates in this file.
   Components read from it and hold no literal copy, so editing text never
   means touching markup.
   --------------------------------------------------------------------------- */

/** Closed union so `astro check` catches a typo'd icon as a build error
 *  rather than rendering a blank square. Keys must match Icon.astro. */
export type IconName =
  | 'shield'
  | 'user-plus'
  | 'receipt'
  | 'wallet'
  | 'map-pin'
  | 'clipboard'
  | 'message'
  | 'arrow-up-right';

export interface Link {
  label: string;
  href: string;
  kind?: 'web' | 'email' | 'phone';
}

export interface Metric {
  /** Kept as a string so "225+" survives without formatting hacks. */
  value: string;
  label: string;
}

export interface Feature {
  icon: IconName;
  title: string;
  description: string;
}

export interface Project {
  name: string;
  subtitle: string;
  client: string;
  status: string;
  summary: string;
  stack: string[];
  metrics: Metric[];
  architecture: string[];
  architectureNote: string;
  features: Feature[];
  links: Link[];
}

export interface Role {
  title: string;
  org: string;
  period: string;
  kind: 'work' | 'leadership';
  bullets: string[];
  /** Rendered as hairline chips under the bullets. */
  tags: string[];
}

export interface Certification {
  name: string;
  nameLocal?: string;
  issuer: string;
  issuerFull?: string;
  credentialId?: string;
  issued: string;
  expires?: string;
  competencies?: { code: string; title: string }[];
  /** Omitted on the BNSP entry by design — it ships as a text credential card
   *  rather than a scan. */
  thumbnail?: { src: ImageMetadata; alt: string };
}

export interface SkillGroup {
  label: string;
  items: string[];
  /** Marks items with the accent square. Used only for "Currently learning". */
  emphasis?: boolean;
}

export interface Profile {
  meta: { title: string; description: string };
  nav: { label: string; href: string }[];
  hero: {
    eyebrow: string;
    name: string;
    role: string;
    tagline: string;
    location: string;
    phone: string;
    phoneHref: string;
    focus: string;
    photo: { src: ImageMetadata; alt: string };
    ctas: Link[];
  };
  about: {
    paragraphs: string[];
    /** Fills the column beside the prose so the section reads as a spec sheet
     *  rather than a lone paragraph block. */
    facts: { key: string; value: string; sub?: string }[];
  };
  project: Project;
  experience: Role[];
  certifications: Certification[];
  skills: SkillGroup[];
  footer: { email: string; links: Link[]; note: string };
}

export const profile: Profile = {
  meta: {
    title: 'Alifa Qadri — Full-Stack Developer',
    description:
      'Full-stack developer in Medan, Indonesia. Laravel and PHP backend development, with a growing focus on AI engineering and DevOps. Built ICH-Pendidikan, a production school management system.',
  },

  nav: [
    { label: 'About', href: '#about' },
    { label: 'Project', href: '#project' },
    { label: 'Experience', href: '#experience' },
    { label: 'Certifications', href: '#certifications' },
    { label: 'Skills', href: '#skills' },
  ],

  hero: {
    eyebrow: 'Portfolio / 2026',
    name: 'Alifa Qadri',
    role: 'Full-Stack Developer',
    tagline:
      'I build backend systems with Laravel and PHP — data models, business logic, and the deployment that puts them in front of real users. Currently working my way into AI engineering and DevOps.',
    location: 'Medan, Indonesia',
    phone: '081360765971',
    phoneHref: 'tel:+6281360765971',
    focus: 'Laravel · PHP · MySQL',
    photo: {
      src: portrait,
      alt: 'Portrait of Alifa Qadri.',
    },
    ctas: [
      { label: 'GitHub', href: 'https://github.com/Qadri54' },
      { label: 'LinkedIn', href: 'https://www.linkedin.com/in/alifa-qadri-26975a2a2/' },
      { label: 'Email', href: 'mailto:alifa.qadri@gmail.com', kind: 'email' },
    ],
  },

  about: {
    paragraphs: [
      "I'm a final-year D3 Informatics Management student at Politeknik Negeri Medan, graduating in July 2026. My focus is backend work: designing the data model, keeping business logic out of the controllers, and getting the result deployed and running against real users rather than leaving it on localhost.",
      'Most of what I know came from building one system end to end — a school management platform now in daily production use. In early 2026 I spent an internship with the IT function at PT Pertamina Patra Niaga Regional I Sumbagut, split between software development and IT support.',
      'I work primarily in Laravel and PHP with MySQL and Nginx, and reach for Python when something needs scripting or automating.',
    ],
    facts: [
      {
        key: 'Education',
        value: 'D3 Informatics Management',
        sub: 'Politeknik Negeri Medan',
      },
      { key: 'Graduating', value: 'July 2026' },
      { key: 'Based in', value: 'Medan, Indonesia' },
      { key: 'Languages', value: 'Indonesian, English' },
      { key: 'Primary stack', value: 'Laravel · PHP · MySQL' },
    ],
  },

  project: {
    name: 'ICH-Pendidikan',
    subtitle: 'Integrated Management System',
    client: "TK IQRA' Creative House — Medan, Indonesia",
    status: 'Production',
    summary:
      'A full-stack school management system that replaced a paper-based process for enrollment, tuition billing, attendance, savings, and report cards. Five user roles, fourteen modules, and scheduled automation running against live data.',
    stack: ['Laravel 12', 'PHP 8.2', 'Tailwind CSS 3', 'Alpine.js 3', 'MySQL', 'Vite 7'],
    metrics: [
      { value: '225+', label: 'Commits' },
      { value: '31', label: 'Tables' },
      { value: '38', label: 'Controllers' },
      { value: '29', label: 'Services' },
    ],
    architecture: ['Controller', 'Service', 'Model'],
    architectureNote:
      'Controllers only handle HTTP. Every piece of business logic lives in a dedicated service class — which is what kept the modules workable once the schema passed thirty tables.',
    features: [
      {
        icon: 'shield',
        title: 'Role-Based Access Control',
        description:
          'Five roles — admin, teacher, parent, principal, and foundation head — each with its own profile table, routed through custom middleware.',
      },
      {
        icon: 'user-plus',
        title: 'Online Enrollment',
        description:
          'Multi-step registration submitted by parents, with an admin approval workflow, installment plans, and payment-proof upload.',
      },
      {
        icon: 'receipt',
        title: 'Automated Tuition Billing',
        description:
          'Monthly invoices generated by a scheduled Artisan command, with automatic overdue detection and admin payment verification.',
      },
      {
        icon: 'wallet',
        title: 'Digital Savings Passbook',
        description:
          'Per-class savings ledgers with individual student passbooks, deposit and withdrawal records, and an open–active–closed lifecycle.',
      },
      {
        icon: 'map-pin',
        title: 'GPS Attendance',
        description:
          'Teacher check-in validated against a configurable geofence radius using the Haversine formula, with selfie capture and live accuracy feedback.',
      },
      {
        icon: 'clipboard',
        title: 'Digital Report Cards',
        description:
          'PAUD-standard assessment across narrative, checklist, physical, and health records. Data is snapshotted on approval so later edits cannot alter an approved report.',
      },
      {
        icon: 'message',
        title: 'WhatsApp Notifications',
        description:
          'A custom Laravel notification channel over the Fonnte API, firing on overdue invoices, payment uploads, and new registrations.',
      },
    ],
    links: [
      { label: 'Repository', href: 'https://github.com/Qadri54/ICH-Pendidikan' },
      { label: 'Live site', href: 'http://ich-pendidikantk.online/' },
    ],
  },

  experience: [
    {
      title: 'Software Developer & IT Support',
      org: 'PT Pertamina Patra Niaga — Regional I Sumbagut',
      period: 'Feb – Apr 2026',
      kind: 'work',
      bullets: [
        'Built Laravel and PHP backend features for internal systems.',
        'Handled deployment and data migration for an asset and inventory management system moving into production.',
        'Provided IT support across troubleshooting, device deployment, and end-user assistance.',
      ],
      tags: ['Laravel', 'PHP', 'MySQL', 'Deployment', 'Data migration'],
    },
    {
      title: 'Chairman',
      org: 'Student Association of Informatics Management (HMPS-MI), Politeknik Negeri Medan',
      period: '2024 – 2025',
      kind: 'leadership',
      bullets: [
        'Led an organisation of 46 members across its divisions.',
        'Ran a fundamental programming mentoring class for incoming students as committee chair, September to November 2024.',
        'Organised an industry visit to a local software house.',
        'Held a Git and GitHub seminar for the study programme.',
      ],
      tags: ['46 members', 'Mentoring programme', 'Industry visit', 'Seminar'],
    },
  ],

  certifications: [
    {
      name: 'Junior Web Developer',
      nameLocal: 'Pengembang Web Pratama',
      issuer: 'BNSP',
      issuerFull: 'Badan Nasional Sertifikasi Profesi',
      credentialId: '62090 2513 3 0168607 2026',
      issued: 'January 2026',
      expires: '2029',
      competencies: [
        { code: 'J.620100.004.02', title: 'Using Data Structures' },
        { code: 'J.620100.005.02', title: 'Implementing User Interface' },
        { code: 'J.620100.011.01', title: 'Programming Software Tools Installation' },
        { code: 'J.620100.016.01', title: 'Writing Code to Guidelines and Best Practices' },
        { code: 'J.620100.017.02', title: 'Implementing Structured Programming' },
        { code: 'J.620100.019.02', title: 'Using Pre-Existing Libraries or Components' },
        { code: 'J.620100.023.02', title: 'Creating Program Code Documents' },
        { code: 'J.620100.025.02', title: 'Debugging' },
      ],
    },
    {
      name: 'Letter of Appreciation',
      nameLocal: 'Inventory Management System',
      issuer: 'PT Pertamina Patra Niaga',
      credentialId: '038/PNDIT1000/2026-S9',
      issued: '26 Feb – 6 Apr 2026',
      thumbnail: {
        src: pertaminaAppreciation,
        alt: 'Letter of appreciation from PT Pertamina Patra Niaga Regional Sumbagut confirming involvement in developing their Inventory Management System between 26 February and 6 April 2026. The personal identity block is redacted.',
      },
    },
    {
      name: 'Appreciation for Service as Chairman',
      issuer: 'Politeknik Negeri Medan',
      issued: '2024 – 2025 term',
      thumbnail: {
        src: hmpsChairmanAward,
        alt: 'Certificate of appreciation for service as chairman of the Informatics Management student association at Politeknik Negeri Medan for the 2024–2025 term.',
      },
    },
    {
      name: 'Mentoring Class — Committee Chair',
      issuer: 'HMPS-MI, Politeknik Negeri Medan',
      issued: 'September – November 2024',
      thumbnail: {
        src: mentoringCommittee,
        alt: 'Certificate recognising the role of committee chair for the Informatics Management mentoring class programme, September to November 2024.',
      },
    },
  ],

  skills: [
    {
      label: 'Backend',
      items: ['Laravel', 'PHP', 'MySQL', 'Eloquent ORM', 'REST APIs'],
    },
    {
      label: 'Frontend (supporting)',
      items: ['Blade', 'Tailwind CSS', 'Alpine.js', 'Livewire', 'Vite'],
    },
    {
      label: 'Tools & infrastructure',
      items: ['Nginx', 'Git', 'Python', 'Linux', 'Composer'],
    },
    {
      label: 'Currently learning',
      items: ['Docker', 'GitHub Actions', 'AI Engineering', 'CI/CD pipelines'],
      emphasis: true,
    },
  ],

  footer: {
    email: 'alifa.qadri@gmail.com',
    links: [
      { label: 'GitHub', href: 'https://github.com/Qadri54' },
      { label: 'LinkedIn', href: 'https://www.linkedin.com/in/alifa-qadri-26975a2a2/' },
    ],
    note: 'Built with Astro · Medan, Indonesia',
  },
};
