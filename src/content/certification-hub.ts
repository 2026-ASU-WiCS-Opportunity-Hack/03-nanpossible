import type {
  CertificationRecertificationRule,
  CertificationTrack,
  CertificationTrackKey,
} from "@/lib/types";

export type CertificationJourneyStep = {
  name: string;
  title: string;
  /** Opens this level's full requirements; absent for Foundations. */
  trackKey?: CertificationTrackKey;
  /** In-page link for steps without a track. */
  href?: string;
  prerequisites: string;
  time: string;
  validity: string;
};

type CertificationProgressionStep = {
  title: string;
  body: string;
};

export const certificationHero = {
  eyebrow: "Global Credential Hub",
  primaryCta: { href: "/become-a-coach", label: "Become a coach" },
  secondaryCta: { href: "#find-training", label: "Find training in your country" },
  title: "How to become a Certified Action Learning Coach",
  intro:
    "WIAL offers three levels of certification for Action Learning coaches. Each level represents increasing expertise, experience, and leadership in the Action Learning community. WIAL is an ICF-accredited training provider, and our CALC certification is an accredited ICF CCE program.",
  metrics: [
    { label: "Certification levels", value: "3" },
    { label: "ICF accredited", value: "CCE" },
    { label: "Global recognition", value: "Yes" },
  ],
  image: {
    src: "/certification/certification-hero.jpg",
    alt: "Coaches and program participants gathered in front of WIAL banners at an Action Learning session",
  },
} as const;

/**
 * Digital-badge copy. No longer rendered on /certification (removed per #143);
 * kept so the site chatbot can still answer Credly questions.
 */
export const certificationBadging = {
  title: "Share your certification with a digital badge",
  intro: {
    beforeCredly:
      "Every WIAL certification comes with a free digital badge issued through ",
    credlyLabel: "Credly",
    afterCredly:
      ", so you can share your achievement on LinkedIn, in your email signature, or on your website in a way anyone can verify in real time.",
  },
  credlyUrl: "https://www.credly.com",
  showsTitle: "What your badge shows",
  shows: [
    "The date your certification was awarded and when it expires.",
    "The competencies you demonstrated to earn it.",
    "Each step you completed along the way.",
    "The work you do to keep your certification current.",
  ],
  claimNote:
    "After you complete a certification, Credly emails you an invitation to claim your badge. There is no fee, participation is optional, and you control what is shared publicly.",
  verificationNote:
    "Because a badge links back to verified data, your credential is far harder to misrepresent than a logo on a resume, and an expired badge is clearly marked when checked.",
  directoryNote:
    "Certified coaches can also display their badge on their profile in the",
  directoryLinkLabel: "WIAL coach directory",
} as const;

export const certificationTracks: CertificationTrack[] = [
  {
    key: "calc",
    level: "CALC",
    anchor: "calc",
    title: "Certified Action Learning Coach",
    tagline: "Recognizes foundational Action Learning coaching competence.",
    summary:
      "The Certified Action Learning Coach (CALC) certification recognizes foundational Action Learning coaching competence. The pathway includes a four-day certification program and a live coaching assessment. CALCs can be internal or external to an organization and are authorized to coach Action Learning on behalf of WIAL.",
    eligibility: [
      "Complete WIAL Foundations and/or the Foundations e-learning course.",
      "No prior coaching experience is required.",
    ],
    requirements: [
      "Complete the four-day CALC certification program.",
      "Pass a live coaching assessment.",
    ],
    progressionLabel:
      "After earning CALC, build documented coaching hours before applying for PALC.",
  },
  {
    key: "palc",
    level: "PALC",
    anchor: "palc",
    title: "Professional Action Learning Coach",
    tagline: "Recognizes advanced coaching competence.",
    summary:
      "The Professional Action Learning Coach (PALC) certification recognizes advanced coaching competence. Candidates complete a four-day certification program, document at least 100 coaching hours and pass a live coaching assessment.",
    eligibility: [
      "Hold a current CALC certification.",
      "Document at least 100 coaching hours.",
    ],
    requirements: [
      "Complete the four-day PALC certification program.",
      "Pass a live coaching assessment.",
    ],
    progressionLabel:
      "After earning PALC, keep building coaching hours and work with an approved WIAL Mentor Coach toward MALC.",
  },
  {
    key: "malc",
    level: "MALC",
    anchor: "malc",
    title: "Master Action Learning Coach",
    tagline: "The highest WIAL coaching certification.",
    summary:
      "The Master Action Learning Coach (MALC) certification recognizes Master-level coaching competence. Candidates document at least 500 coaching hours, complete at least 20 hours with an approved WIAL Mentor Coach, submit three recorded coaching sessions for independent assessment and pass the WIAL Master Coach Credentialing Examination.",
    eligibility: [
      "Hold a current PALC certification.",
      "Document at least 500 coaching hours.",
      "Complete at least 20 hours with an approved WIAL Mentor Coach.",
    ],
    requirements: [
      "Submit three recorded Action Learning coaching sessions for independent assessment.",
      "Pass the WIAL Master Coach Credentialing Examination.",
    ],
    progressionLabel:
      "MALC is the highest coaching certification. Exceptional contribution to the profession is recognized separately through the WIAL Global Fellow distinction.",
  },
];

export const certificationProgression: CertificationProgressionStep[] = [
  {
    title: "CALC",
    body: "Complete a four-day certification program and a live coaching assessment. No prior coaching experience is required.",
  },
  {
    title: "PALC",
    body: "Complete a four-day certification program, document at least 100 coaching hours and pass a live coaching assessment.",
  },
  {
    title: "MALC",
    body: "Document at least 500 coaching hours; complete at least 20 hours with an approved WIAL Mentor Coach; submit three recorded Action Learning coaching sessions for independent assessment; and pass the WIAL Master Coach Credentialing Examination.",
  },
];

/**
 * Professional qualifications and the honorary distinction from WIAL's approved
 * credential framework (#179). They are not coaching certification levels, so
 * they sit outside `certificationTracks`.
 */
export const certificationQualifications = {
  id: "qualifications",
  title: "Professional qualifications",
  intro:
    "Professional qualifications recognize competencies that support the development, delivery and quality assurance of the WIAL certification system.",
  items: [
    {
      title: "WIAL Mentor Coach",
      body: "Recognizes professionals qualified to mentor and support coaches throughout the CALC, PALC and MALC certification pathways.",
    },
    {
      title: "WIAL Certified Trainer",
      body: "Recognizes professionals qualified to deliver CALC and PALC certification programs and other WIAL learning programs through WIAL Affiliates.",
    },
  ],
  deliveryNote:
    "WIAL Certified Trainers deliver certification programs within the Affiliate structure. Coaching credentials recognize an individual's coaching competence; authority to deliver public certification programs belongs to WIAL Affiliates.",
  /** How to qualify is not published; WIAL answers enquiries (Option A on Q4, Dec 2026). */
  contactHref: "/contact?about=Certification",
  contactLabel: "Contact WIAL to learn how to qualify",
} as const;

export const certificationFellow = {
  id: "global-fellow",
  eyebrow: "Honorary recognition",
  title: "WIAL Global Fellow",
  paragraphs: [
    "WIAL Global Fellow is WIAL's highest honorary distinction. It is not a coaching certification or professional qualification.",
    "The WIAL Global Board may award the distinction by invitation to individuals who have made exceptional and sustained contributions to WIAL and the advancement of the Action Learning profession. Contributions may include leadership and service, research and publications, international impact, development of WIAL programs and standards, and significant contribution to the global WIAL community.",
  ],
} as const;

const VALIDITY = "Valid for 2 years";

/**
 * The numbered "how to become a coach" journey (#160). Steps 2-4 map to
 * `certificationTracks` by `trackKey` (the card opens that level's full
 * eligibility and requirements); step 1 links to the Foundations section.
 * Hours and session counts repeat the track requirements above; validity and
 * renewal repeat `certificationRecertificationRules` below — keep them in sync.
 */
export const certificationJourney: CertificationJourneyStep[] = [
  {
    name: "Foundations",
    title: "Foundations of Action Learning",
    href: "#foundations",
    prerequisites: "None. Open to anyone considering Action Learning coaching.",
    time: "2 days, as an intensive session.",
    validity: "Certificate of participation. Nothing to renew.",
  },
  {
    name: "CALC",
    title: "Certified Action Learning Coach",
    trackKey: "calc",
    prerequisites: "Foundations, in person or as e-learning.",
    time: "A four-day certification program and a live coaching assessment.",
    validity: `${VALIDITY}. Renew with coaching hours and one WIAL activity.`,
  },
  {
    name: "PALC",
    title: "Professional Action Learning Coach",
    trackKey: "palc",
    prerequisites: "A current CALC certification.",
    time: "A four-day certification program, 100+ documented coaching hours, and a live coaching assessment.",
    validity: `${VALIDITY}. Renew with coaching hours, two WIAL activities, and leading one program.`,
  },
  {
    name: "MALC",
    title: "Master Action Learning Coach",
    trackKey: "malc",
    prerequisites: "A current PALC certification.",
    time: "500+ coaching hours, 20+ hours with a WIAL Mentor Coach, three recorded sessions, and the Master Coach Credentialing Examination.",
    validity: `${VALIDITY}. Renew with coaching hours, four WIAL activities, mentoring, and publishing.`,
  },
];

export const certificationWhatYouGet = {
  id: "what-you-get",
  title: "What you get",
  items: [
    {
      title: "ICF-accredited training",
      body: "WIAL is an ICF-accredited training provider, and the CALC certification is an accredited ICF Continuing Coach Education (CCE) program.",
    },
    {
      title: "A place in the coach directory",
      body: "Certified coaches are listed in WIAL's public coach directory, where organizations look for an Action Learning coach.",
      linkLabel: "See the coach directory",
    },
    {
      title: "Global recognition",
      body: "Your certification is recognized by WIAL affiliates and the organizations they serve on six continents.",
    },
    {
      title: "After you are certified",
      body: "You are authorized to coach Action Learning on behalf of WIAL, you join a worldwide community of coaches, and you can keep building toward PALC and MALC.",
    },
  ],
} as const;

export const certificationFindTraining = {
  id: "find-training",
  title: "Find training in your country",
  intro:
    "Public CALC and PALC certification programs are delivered exclusively through WIAL Affiliates. Choose your country to see the local affiliate and its upcoming courses.",
  missingCountry: "Don't see your country?",
  coachHref: "/become-a-coach",
  coachLabel: "Tell us where you are",
  coachAfter: " and WIAL will connect you with the nearest affiliate.",
  affiliatePrompt: "Want to bring WIAL to your country?",
  affiliateHref: "/become-an-affiliate",
  affiliateLabel: "Become an affiliate",
} as const;

export const certificationWhy = {
  id: "why",
  title: "Why get certified?",
  paragraphs: [
    "A trained Action Learning coach can strengthen the quality of Action Learning practice. WIAL coaching certifications recognize progressively higher levels of demonstrated coaching competence.",
    "The pathway includes three coaching certifications: Certified Action Learning Coach (CALC), Professional Action Learning Coach (PALC) and Master Action Learning Coach (MALC).",
  ],
  levels: [
    {
      level: "CALC",
      title: "Certified Action Learning Coach",
      body: "Recognizes foundational Action Learning coaching competence. This pathway includes a four-day certification program and a live coaching assessment.",
    },
    {
      level: "PALC",
      title: "Professional Action Learning Coach",
      body: "Recognizes advanced coaching competence. Candidates complete a four-day certification program, document at least 100 coaching hours and pass a live coaching assessment.",
    },
    {
      level: "MALC",
      title: "Master Action Learning Coach",
      body: "Recognizes Master-level coaching competence. Candidates document at least 500 coaching hours, complete at least 20 hours with an approved WIAL Mentor Coach, submit three recorded coaching sessions for independent assessment and pass the WIAL Master Coach Credentialing Examination.",
    },
  ],
} as const;

export const certificationFoundations = {
  id: "foundations",
  title: "Foundations of Action Learning",
  intro: [
    "If you are ready for a deeper understanding of Action Learning, or are considering becoming a certified coach, this intensive two-day Foundations of Action Learning session is the next step.",
    "The session covers the six components of Action Learning and the two ground rules in detail. Participants learn why Action Learning works, and they experience it both as a participant and as a coach.",
  ],
  actionLearningHref: "/action-learning",
  actionLearningLabel: "What is Action Learning?",
  forTitle: "This program is for",
  forWho: ["Potential coaches", "Organizational champions", "Sponsors"],
  participantsTitle: "Participants will",
  participantsWill: [
    "Earn a certificate of participation.",
    "Be able to participate in an Action Learning team.",
    "Become familiar with the practical and conceptual principles behind Action Learning.",
    "Observe how Action Learning works.",
    "Understand the value of the learning coach in an Action Learning session.",
  ],
  inHouse: {
    title: "In-house Foundations option",
    paragraphs: [
      "WIAL can bring Foundations of Action Learning into your organization. The required two days of training can be arranged in several configurations to match your objectives.",
      "It is an effective way to introduce potential Action Learning coaches to the six components used to solve organizational problems, build leaders, and develop learning organizations.",
    ],
    moreHref: "/certification/in-house-programs",
    moreLabel: "See in-house certification programs",
  },
  contactHref: "/contact",
  contactLabel: "Ask about in-house training",
} as const;

export const certificationCalcCourses = {
  id: "calc-courses",
  title: "CALC certification",
  heading: "Certification for Action Learning Coaches",
  image: {
    src: "/certification/calc-certificate-presentation.jpg",
    alt: "A newly certified Action Learning coach receiving a CALC certificate from two WIAL coaches",
  },
  intro: [
    "Becoming a Certified Action Learning Coach builds professional skill, increases organizational value, and can lead to career advancement. This intensive program gives participants the skill and experience they need to coach Action Learning in a range of demanding situations.",
    "Participants enroll in an asynchronous e-learning course, attend a live workshop, and independently lead several Action Learning sessions beyond the class experiences. Workshops may include presenters from organizations that need real solutions.",
    "Every participant coaches at least one session. A dedicated Action Learning Coach works with every team, so trainees get intensive feedback when they take the coaching role.",
  ],
  forTitle: "This program is for",
  forWho: [
    "Professionals who want to become certified Action Learning coaches inside their organization",
    "Independent coaches and consultants who want to become certified in Action Learning",
  ],
  learnTitle: "What participants learn",
  learn: [
    "How to ask questions aligned with the team's problem-solving and team-development stage",
    "How to handle dysfunctional team behavior",
    "How to embed the Action Learning process successfully in the organization",
    "How to sell and manage the Action Learning process inside their organization",
  ],
  certifiedTitle: "Certified Action Learning Coaches will",
  certifiedWill: [
    "Be qualified to coach Action Learning teams within organizations",
    "Be capable of managing Action Learning programs",
    "Be authorized to use the WIAL brand in marketing materials",
    "Become a member of the community of Certified Action Learning Coaches",
  ],
  skillsTitle: "Top skills of tomorrow",
  skillsSource:
    "Extracted from the World Economic Forum Future of Jobs Report 2020.",
  skills: [
    "Analytical thinking and innovation",
    "Active learning and learning strategies",
    "Complex problem-solving",
    "Critical thinking and analysis",
    "Creativity, originality, and initiative",
    "Leadership and social influence",
    "Resilience, stress tolerance, and flexibility",
    "Reasoning, problem-solving, and ideation",
  ],
} as const;

export const certificationBecomeACoach = {
  id: "become-a-coach",
  title: "Who gets WIAL Action Learning certified?",
  image: {
    src: "/certification/certified-coaches-cohort.jpg",
    alt: "Newly certified Action Learning coaches holding their WIAL certificates after a workshop",
  },
  intro: [
    "Action Learning is a powerful tool for individuals, teams, and organizations in any industry. WIAL is an international organization offering services on six continents.",
  ],
  industriesLead: "Members of the WIAL community come from many industries:",
  industries: [
    "Marketing",
    "Education",
    "Manufacturing",
    "Banking",
    "Retail",
    "Hospitality",
    "Technology",
  ],
  industriesMore: "and more",
  joinNote:
    "Join WIAL and notice improvements in your work, from problem solving to idea generation.",
  servicesBefore: "Check out our ",
  servicesLabel: "Solution Spheres",
  servicesHref: "/for-organizations",
  servicesAfter: " and the services we offer.",
  contactHref: "/become-a-coach",
  contactLabel: "Become a coach",
} as const;

export const certificationPrograms = {
  id: "programs",
  title: "Programs",
  intro: [
    "WIAL's training programs for Action Learning coaches are listed here. Start with Foundations, continue into the CALC certification course, or bring certification in-house.",
  ],
  items: [
    {
      title: "Foundations of Action Learning",
      href: "#foundations",
      body: "An intensive two-day session covering the six components and two ground rules, with practice as both a participant and a coach.",
    },
    {
      title: "CALC certification",
      href: "#calc-courses",
      body: "The certification course for Action Learning coaches: e-learning, a live workshop, and independently led sessions.",
    },
    {
      title: "In-house programs",
      href: "/certification/in-house-programs",
      body: "Customized in-house certification and staffing for organizations in the United States and internationally.",
    },
  ],
} as const;

export const certificationInHouse = {
  id: "in-house",
  title: "In-house programs",
  href: "/certification/in-house-programs",
  hrefLabel: "Explore in-house programs",
  /** One-paragraph teaser shown on the /certification hub (#143 moved the full copy to its own page). */
  teaser:
    "WIAL runs customized in-house certification programs for Action Learning coaches in the United States and internationally, and can staff large leadership development programs with certified, experienced coaches.",
  /**
   * Who arranges an in-house program (WIAL's answer to Q6, Dec 2026). Shown on the
   * hub teaser and the in-house page; repeated in the pages.json entries for
   * `certification` and `for-organizations` (keep in sync).
   */
  arrangedThrough:
    "In-house programs are arranged through your local WIAL Affiliate, or through WIAL Global where there is no Affiliate.",
  findAffiliateHref: "/certification#find-training",
  findAffiliateLabel: "Find your local affiliate",
  pageTitle: "In-house Action Learning coach certification programs",
  metaDescription:
    "Bring WIAL Action Learning coach certification in-house: a customized six-day program for your organization, plus experienced certified coaches to staff large leadership development programs.",
  eyebrow: "In-house programs",
  image: {
    src: "/certification/certification-hero.jpg",
    alt: "Coaches and program participants gathered in front of WIAL banners at an Action Learning session",
  },
  highlights: [
    {
      title: "Six days, arranged around you",
      body: "The required six days of training can be arranged in several configurations to match your objectives and your calendar.",
    },
    {
      title: "The same standard as public programs",
      body: "In-house programs follow the same objectives as WIAL's public programs and are customized to your organization's specific requirements and challenges.",
    },
    {
      title: "Coaches for large programs",
      body: "WIAL provides certified, experienced Action Learning coaches to staff large leadership development programs.",
    },
  ],
  foundationsNote:
    "Want to start smaller? WIAL also delivers the two-day Foundations of Action Learning program in-house.",
  foundationsHref: "/certification#foundations",
  foundationsLabel: "About Foundations of Action Learning",
  backHref: "/certification",
  backLabel: "All certification programs",
  intro: [
    "WIAL offers customized in-house training in the United States and internationally. We will run an in-house certification program for Action Learning coaches at your organization. The required six days of training can be arranged in several configurations to match your objectives.",
    "In-house programs follow the same objectives as the public programs, and they can be customized to address specific requirements and challenges in your organization. This is an effective way to train coaches assigned to Action Learning teams and to develop employee programs.",
    "WIAL can also provide the staffing for large leadership development programs that need highly qualified, experienced Action Learning coaches. Only certified, experienced coaches are used for this work.",
  ],
  quote: {
    quote:
      "Last week was one of the best leadership development experiences I've been a part of at Microsoft. You and the team should be proud of what you put together and the results!",
    attribution: "Dan Grady, Premier Field Engineering Director, Microsoft",
  },
  contactHref: "/contact",
  contactLabel: "Ask about in-house training",
} as const;

export const certificationRecertificationRules: CertificationRecertificationRule[] = [
  {
    track: "calc",
    validity: "2 years",
    annualRequirements: [
      "Submit proof of Action Learning coaching hours.",
      "Participate in one WIAL activity.",
      "Renew through WIAL's online renewal form.",
    ],
  },
  {
    track: "palc",
    validity: "2 years",
    annualRequirements: [
      "Submit proof of Action Learning coaching hours.",
      "Participate in two WIAL activities.",
      "Lead at least one Foundations, CALC, or Intensive program.",
      "Renew through WIAL's online renewal form.",
    ],
  },
  {
    // SALC is no longer offered; renewal rules stay for existing SALCs (chatbot only).
    track: "salc",
    validity: "2 years",
    annualRequirements: [
      "Submit proof of Action Learning coaching hours.",
      "Participate in three WIAL activities.",
      "Lead at least one Foundations, CALC, or Intensive program.",
      "Mentor two qualified CALCs, or successfully certify one CALC candidate.",
      "Review certification papers as requested.",
      "Renew through WIAL's online renewal form.",
    ],
  },
  {
    track: "malc",
    validity: "2 years",
    annualRequirements: [
      "Submit proof of Action Learning coaching hours.",
      "Participate in four WIAL activities.",
      "Submit a success story or publish content on social media.",
      "Lead at least one Foundations, CALC, or Intensive program.",
      "Mentor two qualified CALCs, or successfully certify one CALC candidate.",
      "Publish or present, and write at least one article for the WIAL newsletter.",
      "Review certification papers as requested.",
      "Renew through WIAL's online renewal form.",
    ],
  },
];