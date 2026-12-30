// Home page copy, taken from "COVANTUM – Homepage Content (US Market)".
// Kept in one place so the nav, sections and footer stay in sync.

export const practices = [
  {
    id: "practice-advisory",
    num: "01",
    short: "Advisory",
    title: "Healthcare Advisory",
    tagline: "Strategic clarity for complex healthcare markets.",
    body: "We help healthcare organizations understand their markets, define their positioning, and communicate their value with greater clarity.",
    listLabel: "Our advisory capabilities include:",
    items: [
      "Healthcare brand positioning and strategy",
      "Market and buyer research",
      "Value proposition development",
      "Stakeholder engagement planning",
      "Go-to-market and launch strategy",
    ],
    cta: "Explore Healthcare Advisory",
  },
  {
    id: "practice-science",
    num: "02",
    short: "Science",
    title: "Scientific Communications",
    tagline: "Complex science. Clearly communicated.",
    body: "We translate scientific evidence and clinical knowledge into accurate, accessible, and audience-relevant communication.",
    listLabel: "Our scientific communication capabilities include:",
    items: [
      "Medical and scientific writing",
      "Manuscript and publication support",
      "Scientific narrative development",
      "Literature and evidence reviews",
      "Survey design and analysis",
      "Scientific and educational content",
    ],
    cta: "Explore Scientific Communications",
  },
  {
    id: "practice-hcp",
    num: "03",
    short: "Engagement",
    title: "HCP Engagement",
    tagline: "Meaningful engagement with healthcare professionals.",
    body: "We help organizations develop relevant engagement initiatives that connect scientific information with the needs and interests of healthcare professionals.",
    listLabel: "Our HCP engagement capabilities include:",
    items: [
      "HCP engagement strategy",
      "Clinician education programs",
      "Scientific webinars and podcasts",
      "Educational content development",
      "Scientific community building",
      "Engagement planning and reporting",
    ],
    cta: "Explore HCP Engagement",
  },
  {
    id: "practice-digital",
    num: "04",
    short: "Digital",
    title: "Digital Strategy & Communications",
    tagline: "Digital experiences built around healthcare understanding.",
    body: "We combine healthcare knowledge with digital communication capabilities to strengthen brand visibility, communicate value, and support audience engagement.",
    listLabel: "Our capabilities include:",
    items: [
      "Healthcare website strategy and development",
      "Search engine optimization",
      "Healthcare content marketing",
      "Digital campaigns",
      "Executive thought leadership",
      "Multimedia communication",
      "Digital performance measurement",
    ],
    cta: "Explore Digital Strategy",
  },
] as const;

export const industries = [
  {
    id: "industry-medtech",
    num: "01",
    title: "Medtech & Diagnostics",
    tagline: "Communicate with clinical differentiation. Strengthen market understanding.",
    body: "We help medical technology and diagnostics organizations communicate their clinical value, build compelling product narratives, and develop meaningful engagement strategies for healthcare professionals.",
    items: [
      "Clinical value communication",
      "Product and brand positioning",
      "Physician education",
      "HCP engagement",
      "Launch communication",
    ],
    cta: "Discuss Your Medtech Challenge",
    orgType: "Medtech & Diagnostics",
    art: "pulse",
  },
  {
    id: "industry-biotech",
    num: "02",
    title: "Emerging Biotech & Life Sciences",
    tagline: "Make complex science easier to understand and communicate.",
    body: "We support emerging biotechnology and life sciences organizations in translating scientific evidence into credible narratives, educational content, and publication-focused communication.",
    items: [
      "Scientific communications",
      "Medical writing and publications",
      "Evidence-based narratives",
      "Medical education content",
      "Scientific stakeholder engagement",
    ],
    cta: "Discuss Your Scientific Communication Needs",
    orgType: "Pharmaceutical & Biotech",
    art: "molecule",
  },
  {
    id: "industry-digital",
    num: "03",
    title: "Digital Health & Health-Tech",
    tagline: "Build credibility around healthcare innovation.",
    body: "We help digital health and health-tech companies communicate their value proposition, establish differentiated market positioning, and strengthen their digital presence.",
    items: [
      "Healthcare brand positioning",
      "Digital communication strategy",
      "Website messaging and content",
      "SEO and thought leadership",
      "Healthcare audience engagement",
    ],
    cta: "Discuss Your Digital Health Strategy",
    orgType: "Digital Health & Health-Tech",
    art: "network",
  },
] as const;

export const pillars = [
  { title: "Evidence-Led Thinking", body: "Grounded in science, research, and clinical understanding." },
  { title: "Healthcare Expertise First", body: "Built around the complexities of the healthcare ecosystem." },
  {
    title: "Compliance-Conscious Approach",
    body: "Respecting scientific accuracy and applicable regulatory and ethical considerations.",
  },
  { title: "Outcome-Oriented Strategy", body: "Focused on meaningful progress, not simply the volume of deliverables." },
] as const;

export const principles = [
  {
    title: "Healthcare Expertise First",
    body: "We begin with an understanding of healthcare, clinical contexts, and the stakeholders involved. This informs how we approach every assignment.",
  },
  {
    title: "Evidence-Led, Always",
    body: "We value scientific accuracy and research-backed thinking. Our communication is developed with attention to the evidence supporting the message.",
  },
  {
    title: "Integrity & Responsibility",
    body: "We recognize the importance of scientific accuracy, transparency, and applicable regulatory and ethical considerations in healthcare communication.",
  },
  {
    title: "Measured by Meaningful Outcomes",
    body: "We establish objectives before execution and evaluate performance against relevant measures, rather than focusing solely on the volume of work produced.",
  },
] as const;

export const steps = [
  {
    num: "01",
    title: "Understand",
    body: "We begin by understanding your organization, the scientific context, your target audiences, and the challenge you want to address.",
  },
  {
    num: "02",
    title: "Strategize",
    body: "We translate those insights into a focused strategy, defining the messaging, communication priorities, and engagement direction.",
  },
  {
    num: "03",
    title: "Create & Execute",
    body: "Our team develops and executes the relevant scientific, strategic, educational, and digital communication initiatives.",
  },
  {
    num: "04",
    title: "Review & Measure",
    body: "We review the work against agreed quality standards and evaluate performance against the objectives established at the beginning of the engagement.",
  },
] as const;

export const insightCategories = [
  {
    title: "Scientific Communications",
    body: "Understanding evidence, scientific narratives, medical writing, and publications.",
  },
  {
    title: "HCP Engagement",
    body: "Exploring meaningful healthcare professional engagement and clinician education.",
  },
  {
    title: "Healthcare Strategy",
    body: "Understanding positioning, differentiation, stakeholder needs, and market opportunities.",
  },
  {
    title: "Digital Health & Innovation",
    body: "Exploring digital communication, health-tech positioning, and healthcare marketing.",
  },
] as const;

export const articles = [
  {
    tag: "Scientific Communications",
    title: "From Complex Evidence to Clear Communication: A Practical Framework",
  },
  {
    tag: "HCP Engagement",
    title: "What Makes an Effective Healthcare Professional Engagement Strategy?",
  },
  {
    tag: "Digital Health & Innovation",
    title: "Building a Differentiated Brand in the Digital Health Market",
  },
] as const;

export const organizationTypes = [
  "Pharmaceutical & Biotech",
  "Medtech & Diagnostics",
  "Digital Health & Health-Tech",
  "Healthcare Provider",
  "Healthcare Services",
  "Other",
];

export const interestAreas = [
  "Healthcare Advisory",
  "Scientific Communications",
  "HCP Engagement",
  "Digital Strategy & Communications",
  "Other",
];
