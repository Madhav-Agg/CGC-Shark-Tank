export const GOOGLE_FORM =
  'https://forms.google.com/...'

export const RULEBOOK_PATH = '/rulebook.pdf'

export const SITE = {
  title: 'CGC Shark Tank | Fusion Club',
  description:
    'Official website of CGC Shark Tank by Fusion Club. Register now to pitch your startup before alumni and industry founders.',
} as const

export const EVENT = {
  name: 'CGC Shark Tank',
  organizer: 'Fusion Club',
  badge: 'Fusion Club Presents',
  tagline: 'Pitch. Impress. Get Funded.',
  description:
    'A startup pitching competition where the brightest student founders present their ideas before alumni and real industry leaders for a chance to receive mentorship, recognition, and potential investment.',
  venue: 'Seminar Hall, CGC Landran',
  date: 'Coming Soon',
  time: 'Coming Soon',
  teamSize: '1–4 Members',
  maxTeamSize: 4,
} as const

export const ROUNDS = [
  { label: 'Round 01', title: 'Pitch Wars' },
  { label: 'Round 02', title: 'Deal or No Deal' },
] as const

export const CONTACT = {
  email: 'fusion@cgc.edu',
  phone: '+91 XXXXXXXXXX',
  instagram: '@fusion.cgc',
  instagramUrl: 'https://instagram.com/fusion.cgc',
} as const

export const NAV_LINKS = [
  { label: 'About', href: '#about' },
  { label: 'Timeline', href: '#timeline' },
  { label: 'Rulebook', href: '#rules' },
  { label: 'Contact', href: '#contact' },
] as const

export const ABOUT_CARDS = [
  {
    title: 'Pitch Your Startup',
    body: 'Present your innovative business idea in front of experienced judges.',
  },
  {
    title: 'Learn From Founders',
    body: 'Receive valuable feedback from alumni and industry entrepreneurs.',
  },
  {
    title: 'Get Investment Opportunities',
    body: 'Exceptional ideas may receive funding, mentorship and incubation support.',
  },
] as const

export const TIMELINE = [
  {
    step: '01',
    title: 'Registration',
    body: 'Fill the Google Form before registrations close.',
  },
  {
    step: '02',
    title: 'Pitch Wars',
    body: 'Pitch before distinguished CGC alumni.',
  },
  {
    step: '03',
    title: 'Deal or No Deal',
    body: 'Selected teams pitch to startup founders and investors.',
  },
  {
    step: '04',
    title: 'Results',
    body: 'Winners, networking and future opportunities.',
  },
] as const

export const ELIGIBILITY = [
  'Open to all CGC students',
  'Individual or team participation',
  `Original startup ideas only`,
  `Maximum team size of ${EVENT.maxTeamSize}`,
] as const

export const RULES_PREVIEW = [
  'Prepare a professional pitch',
  'Respect allotted time',
  'Plagiarism leads to disqualification',
  'Final decision rests with judges',
] as const

export type Judge = {
  id: string
  name: string
  role: string
  affiliation: string
  photo?: string
  panel: 'alumni' | 'founder'
}

export const JUDGES: Judge[] = [
  {
    id: 'alumni-1',
    name: 'Alumni Judge',
    role: 'Alumni',
    affiliation: 'Company',
    panel: 'alumni',
  },
  {
    id: 'alumni-2',
    name: 'Alumni Judge',
    role: 'Alumni',
    affiliation: 'Company',
    panel: 'alumni',
  },
  {
    id: 'alumni-3',
    name: 'Alumni Judge',
    role: 'Alumni',
    affiliation: 'Company',
    panel: 'alumni',
  },
  {
    id: 'founder-1',
    name: 'Founder Name',
    role: 'Investor / Founder',
    affiliation: 'Startup',
    panel: 'founder',
  },
  {
    id: 'founder-2',
    name: 'Founder Name',
    role: 'Investor / Founder',
    affiliation: 'Startup',
    panel: 'founder',
  },
  {
    id: 'founder-3',
    name: 'Founder Name',
    role: 'Investor / Founder',
    affiliation: 'Startup',
    panel: 'founder',
  },
]

export const FAQ = [
  {
    q: 'Who can participate?',
    a: 'CGC Shark Tank is open to all students of Chandigarh Group of Colleges. Bring an original startup idea and you are eligible to register.',
  },
  {
    q: 'Can I participate individually?',
    a: 'Yes. You may pitch as an individual founder or as a team of up to four members.',
  },
  {
    q: 'Do I need a working prototype?',
    a: 'A prototype is not required. A clear problem, solution, and business model are enough for Round 1. Traction or a demo will strengthen your final pitch.',
  },
  {
    q: 'Is there any registration fee?',
    a: 'Registration details, including any fee, will be confirmed in the official rulebook. Check the form before you submit.',
  },
  {
    q: 'Will investors actually attend?',
    a: 'The final round is designed around startup founders and investors. Exceptional ideas may receive mentorship, recognition, and potential investment.',
  },
] as const

export const ASSETS = {
  logo: '/brand/fusion-logo.png',
  mark: '/brand/fusion-mark.png',
  favicon: '/favicon.png',
} as const
