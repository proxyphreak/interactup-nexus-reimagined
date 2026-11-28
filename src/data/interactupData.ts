export interface ProgramItem {
  id: string;
  title: string;
  category: 'Communication' | 'Corporate' | 'Hackathon' | 'Global';
  badge: string;
  tagline: string;
  format: string;
  mode: string;
  highlight: string;
  description: string;
  outcomes: string[];
  curriculum: string[];
  accent: 'indigo' | 'emerald' | 'amber' | 'cyan';
}

export interface CommitteeItem {
  id: string;
  name: string;
  shortName: string;
  leadFocus: string;
  scope: string;
  mission: string;
  responsibilities: string[];
  perks: string[];
}

export interface VoiceLabPrompt {
  id: string;
  track: 'Debate Clash' | 'Corporate Case' | 'Startup Pitch' | 'Policy Summit';
  difficulty: 'Foundation' | 'Intermediate' | 'National Finals';
  prompt: string;
  hookTip: string;
  argumentTip: string;
  impactTip: string;
}

export interface PathfinderGoal {
  id: string;
  label: string;
  subtitle: string;
  recommendedProgram: string;
  committeeFit: string;
  first30Days: string[];
  outcome: string;
}

// Verified organizational figures from InteractUp's official Unstop & interactup.in profiles
export const IMPACT_STATS = [
  { label: 'Youth & Student Members', value: 5000, suffix: '+', detail: 'Pan-India community-led network' },
  { label: 'Corporate Professionals', value: 400, suffix: '+', detail: 'Mentors, judges & industry leaders' },
  { label: 'Partner Organizations', value: 200, suffix: '+', detail: 'Corporates across diverse sectors' },
  { label: 'Nexus Prize & Bonus Pool', value: 100000, prefix: '₹', suffix: '', detail: '₹50K base + ₹50K production bonus' },
];

export const PROGRAMS: ProgramItem[] = [
  {
    id: 'debate-clash',
    title: 'Debate Clash & Public Speaking Cohorts',
    category: 'Communication',
    badge: 'Flagship Skill Track',
    tagline: 'Overcome stage anxiety. Master structured persuasion, casing, and rebuttal.',
    format: 'Cohort-Based',
    mode: 'Live Online + Campus Chapters',
    highlight: 'Stage Anxiety Reduction',
    description:
      'Built to turn hesitant speakers into confident communicators. Through structured debate clashes, critical thinking drills, and peer feedback, students develop clarity and executive presence.',
    outcomes: [
      'Reduce stage fear through progressive live speaking rounds',
      'Master structured argumentation (Claim → Warrant → Impact)',
      'Build real-time rebuttal and critical thinking agility',
    ],
    curriculum: [
      'Phase 1: Vocal Presence, Pacing & Breaking Stage Anxiety',
      'Phase 2: Structured Casing, Logical Framing & Rebuttals',
      'Phase 3: National Debate Clash Rounds & Jury Feedback',
    ],
    accent: 'indigo',
  },
  {
    id: 'network-to-net-worth',
    title: 'Network to Net Worth Challenge',
    category: 'Corporate',
    badge: 'Corporate Bridge',
    tagline: 'Leverage professional networks, navigate modern hiring, and solve brand strategy cases.',
    format: 'National Challenge',
    mode: 'Pan-India Online',
    highlight: '400+ Industry Professionals',
    description:
      'Bridging the academic-to-corporate divide. Participants learn how to build high-value professional connections, navigate corporate hiring markets, and present strategy solutions to practitioners.',
    outcomes: [
      'Exposure to 400+ professionals across 200+ corporate organizations',
      'Pre-Placement Interviews (PPIs), mentorship & Letters of Recommendation',
      'Practical corporate branding & referral strategy experience',
    ],
    curriculum: [
      'Round 1: Personal Positioning & Strategic Networking',
      'Round 2: Live Brand Strategy & Business Case Challenge',
      'Round 3: Executive Pitching & Jury Evaluation',
    ],
    accent: 'emerald',
  },
  {
    id: 'nexus-hackathon',
    title: 'InteractUp Nexus National Hackathon',
    category: 'Hackathon',
    badge: 'Live on Unstop',
    tagline: 'Design, code, and deploy functional digital experiences beyond conventional websites.',
    format: 'Team Size: 1–3',
    mode: 'Completely Online',
    highlight: '₹50K Base + ₹50K Bonus Pool',
    description:
      'A national product engineering and UI/UX reimagination challenge hosted on Unstop. Students, developers, and designers build functional, deployable platforms with real-world utility.',
    outcomes: [
      '₹50,000 Base Cash Prize Pool + ₹50,000 Production Bonus Pool',
      'Pre-Placement Interviews (PPIs) & internship opportunities with InteractUp',
      'Opportunity for winning builds to become InteractUp’s real digital presence',
    ],
    curriculum: [
      'Round 1: Website Reimagination, UI/UX & Live Deployment',
      'Round 2: Final Jury Evaluation & Production Readiness Review',
    ],
    accent: 'amber',
  },
  {
    id: 'university-immersion',
    title: 'New Delhi University Immersion Program',
    category: 'Global',
    badge: 'Institutional Immersion',
    tagline: 'Experiential leadership, live market challenges, and simulation games with partner campuses.',
    format: 'Multi-Day Immersion',
    mode: 'New Delhi & Partner Campuses',
    highlight: 'Mgmt, Engg, Law & Liberal Arts',
    description:
      'InteractUp collaborates with universities and colleges to deliver hands-on experiential learning—combining live market challenges, behavioral tracking, and customized leadership modules.',
    outcomes: [
      'Cross-disciplinary collaboration across management, engineering, law & liberal arts',
      'Live market simulations and behavioral leadership feedback',
      'Direct interaction with startup founders and corporate practitioners',
    ],
    curriculum: [
      'Module 1: Live Market & Strategy Simulations',
      'Module 2: Behavioral Leadership & Team Execution',
      'Module 3: Industry Roundtables & Immersion Showcase',
    ],
    accent: 'cyan',
  },
  {
    id: 'international-summit',
    title: 'International Youth Summit Position Challenge',
    category: 'Global',
    badge: 'Global Strategy',
    tagline: 'Propose international expansion strategies and debate global economic & social policy.',
    format: 'Position Challenge',
    mode: 'National Online Track',
    highlight: 'Cross-Border Youth Policy',
    description:
      'Equips young leaders to think beyond borders. Participants draft international expansion roadmaps and defend global economic and social policy positions.',
    outcomes: [
      'Structured policy drafting and geopolitical analysis skills',
      'Cross-border perspective on youth leadership and expansion',
      'National recognition and portfolio-ready position dossiers',
    ],
    curriculum: [
      'Stage 1: International Expansion & Policy Research Brief',
      'Stage 2: Position Paper Submission & Counter-Arguments',
      'Stage 3: Summit Presentation & Panel Review',
    ],
    accent: 'indigo',
  },
];

// Verified National Core Committees of InteractUp
export const COMMITTEES: CommitteeItem[] = [
  {
    id: 'skill-dev',
    name: 'Skill Development Committee',
    shortName: 'Skill Development',
    leadFocus: 'Public Speaking, Critical Thinking & Leadership',
    scope: 'National Core Committee',
    mission:
      'Drives capability-building across India by designing free communication cohorts, debate clashes, critical thinking labs, and national-level student competitions.',
    responsibilities: [
      'Curate public speaking, casing, and debate clash initiatives',
      'Build accessible learning resources for students across campuses',
      'Mentor emerging speakers to overcome stage anxiety',
    ],
    perks: ['National Committee Leadership', 'Letters of Recommendation', 'Direct Founder Mentorship'],
  },
  {
    id: 'corporate',
    name: 'Corporate Committee',
    shortName: 'Corporate Committee',
    leadFocus: 'Industry Partnerships, Mentors & PPI Pathways',
    scope: 'National Core Committee',
    mission:
      'Builds strategic bridges between InteractUp’s student community and 400+ working professionals across 200+ corporate organizations to unlock mentorship and career opportunities.',
    responsibilities: [
      'Onboard corporate leaders, founders, CAs, and MBA mentors',
      'Coordinate industry-judged challenges like Network to Net Worth',
      'Facilitate corporate exposure, referrals, and PPI pipelines',
    ],
    perks: ['Executive Network Access', 'Corporate Strategy Experience', 'Priority PPI Exposure'],
  },
  {
    id: 'startup',
    name: 'Startup Committee',
    shortName: 'Startup Committee',
    leadFocus: 'Entrepreneurship, Innovation & Founder Support',
    scope: 'National Core Committee',
    mission:
      'Cultivates early-stage entrepreneurial thinking among youth by supporting aspiring student founders with execution frameworks, product challenges, and venture feedback.',
    responsibilities: [
      'Support early-stage student startup ideas and business execution',
      'Organize innovation sprints and founder-led feedback clinics',
      'Connect young builders with practitioners and ecosystem mentors',
    ],
    perks: ['Startup Incubation Exposure', 'Founder Feedback Loops', 'Venture Execution Portfolio'],
  },
];

export const VOICE_LAB_PROMPTS: VoiceLabPrompt[] = [
  {
    id: 'vl-1',
    track: 'Debate Clash',
    difficulty: 'Intermediate',
    prompt: 'Should AI literacy and public speaking be mandatory credit courses across all Indian undergraduate degrees?',
    hookTip: 'Start with a clear contrast between academic degrees and real-world boardroom readiness.',
    argumentTip: 'Anchor on two pillars: economic competitiveness and democratizing confidence beyond metro cities.',
    impactTip: 'End by summarizing how structured communication unlocks employability at scale.',
  },
  {
    id: 'vl-2',
    track: 'Corporate Case',
    difficulty: 'National Finals',
    prompt: 'A student-focused learning platform sees high Day-1 signups but sharp Week-1 drop-off. Pitch a community-led retention fix.',
    hookTip: 'Diagnose the root cause immediately: passive content isolates learners; peer cohorts drive accountability.',
    argumentTip: 'Propose peer-led micro-cohorts, live speaking sprints, and practitioner mentor office hours.',
    impactTip: 'Close with how organic campus referrals turn retained members into ambassadors.',
  },
  {
    id: 'vl-3',
    track: 'Startup Pitch',
    difficulty: 'Foundation',
    prompt: 'Pitch a campus micro-mentorship initiative that connects undergraduates with working professionals two years into their careers.',
    hookTip: 'Frame the relatability gap: students trust peers who recently navigated campus-to-corporate transitions.',
    argumentTip: 'Highlight structured 15-minute review sprints, resume/case teardowns, and verified mentor trust.',
    impactTip: 'End with your campus launch wedge: start with focused cohorts and scale through measurable outcomes.',
  },
  {
    id: 'vl-4',
    track: 'Policy Summit',
    difficulty: 'National Finals',
    prompt: 'How can youth-led NGOs partner with universities to bridge traditional curricula with dynamic industry skills?',
    hookTip: 'Contrast classroom theory with rapidly shifting corporate expectations for fresh graduates.',
    argumentTip: 'Outline a co-curricular model: universities bring reach, youth NGOs bring live simulations & mentors.',
    impactTip: 'Conclude with measurable student readiness without adding heavy infrastructure cost.',
  },
];

export const PATHFINDER_GOALS: PathfinderGoal[] = [
  {
    id: 'speaking',
    label: 'Conquer Stage Fear & Speak with Authority',
    subtitle: 'Public speaking, debate clashes & critical thinking',
    recommendedProgram: 'Debate Clash & Public Speaking Cohorts',
    committeeFit: 'Skill Development Committee',
    first30Days: [
      'Complete 3 structured 90-second Voice Lab drills',
      'Participate in live Debate Clash & casing sessions',
      'Deliver a structured rebuttal with peer & mentor feedback',
    ],
    outcome: 'Build stage confidence and structured argumentation for national competitions.',
  },
  {
    id: 'corporate',
    label: 'Crack Corporate Roles & Build High-Value Networks',
    subtitle: 'Referrals, brand strategy cases & PPIs',
    recommendedProgram: 'Network to Net Worth Challenge',
    committeeFit: 'Corporate Committee',
    first30Days: [
      'Refine your professional positioning and outreach strategy',
      'Tackle a real-world corporate & brand strategy challenge',
      'Engage with mentors from InteractUp’s 400+ professional network',
    ],
    outcome: 'Unlock Pre-Placement Interviews (PPIs), LoRs, and corporate readiness.',
  },
  {
    id: 'builder',
    label: 'Build & Ship Real Tech / Startup Products',
    subtitle: 'Hackathons, UI/UX engineering & startup execution',
    recommendedProgram: 'InteractUp Nexus National Hackathon',
    committeeFit: 'Startup Committee',
    first30Days: [
      'Form a 1–3 member team of builders and designers',
      'Design, code, and deploy a functional product prototype',
      'Present your architecture and UX to practitioner judges',
    ],
    outcome: 'Compete for the ₹1,00,000 Nexus prize & bonus pool plus PPI tracks.',
  },
  {
    id: 'global',
    label: 'Lead Campus Immersions & Global Policy Dialogues',
    subtitle: 'University immersions & international youth summits',
    recommendedProgram: 'New Delhi University Immersion Program',
    committeeFit: 'Skill Development Committee',
    first30Days: [
      'Draft a structured policy or market expansion position brief',
      'Participate in live simulation games & market challenges',
      'Collaborate across management, engineering, law & liberal arts peers',
    ],
    outcome: 'Gain experiential leadership credentials and national policy exposure.',
  },
];

export const COMMUNITY_PILLARS = [
  {
    audience: 'Students & Campus Leaders',
    title: 'From Stage Anxiety to National Finals',
    description:
      'Whether you are in engineering, management, law, or liberal arts, InteractUp gives you free, high-rigor speaking cohorts, case challenges, and leadership roles inside national committees.',
  },
  {
    audience: 'Aspiring Founders & Builders',
    title: 'Execution Over Passive Theory',
    description:
      'Through the Startup Committee and InteractUp Nexus National Hackathon, young innovators ship real products, test business models, and pitch directly to practitioners.',
  },
  {
    audience: 'Corporate Mentors & Partners',
    title: '400+ Professionals Across 200+ Orgs',
    description:
      'Working professionals, founders, CAs, and MBA leaders mentor students, judge national competitions, and open doors to internships, referrals, and Pre-Placement Interviews.',
  },
];
