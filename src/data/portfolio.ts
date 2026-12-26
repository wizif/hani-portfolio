export interface ExperienceItem {
  id: string;
  role: string;
  organization: string;
  location: string;
  period: string;
  type: "Full-Time" | "Apprenticeship" | "Training";
  badge: string;
  highlights: string[];
}

export interface EducationItem {
  degree: string;
  institution: string;
  period: string;
  score: string;
}

export interface LabParameter {
  code: string;
  name: string;
  category: "Organic Load" | "Solids & Clarity" | "Biological Control" | "Chemical Balance";
  purpose: string;
  context: string;
}

export interface SkillItem {
  name: string;
  category: "Wastewater & ZLD" | "Compliance & Audits" | "Safety & Operations";
  detail: string;
}

export interface LanguageItem {
  name: string;
  level: string;
}

export const profile = {
  name: "Hanish",
  fullName: "Hanish",
  role: "Environmental Associate",
  specialization: "Zero Liquid Discharge (ZLD) & Environmental Compliance",
  currentOrg: "Kudos Chemie Ltd. (UPL Group)",
  currentDesignation: "ZLD Lab In-Charge",
  workLocation: "Derabassi, Punjab",
  hometown: "Nurpur, Distt. Kangra, Himachal Pradesh",
  phone: "+91 7876098454",
  phoneHref: "tel:+917876098454",
  email: "hanishsingh030@gmail.com",
  emailHref: "mailto:hanishsingh030@gmail.com",
  cvPath: "/Hanish_Updated_CV-1.pdf",
  summary:
    "Environmental Sciences postgraduate with industrial experience in environmental management, Zero Liquid Discharge (ZLD), wastewater treatment, and Multiple Effect Evaporator (MEE) operations. Currently serving as an Environmental Associate and ZLD Lab In-Charge, leading wastewater laboratory analysis, environmental & water audits, Pollution Control Board (PCB) compliance reporting, hazardous waste documentation, and site PPE & Work Permit System adherence.",
  heroStats: [
    { value: "ZLD Lab", label: "In-Charge at Kudos Chemie (UPL Group)" },
    { value: "8+ Assays", label: "COD, BOD, TSS, TDS, pH, MLSS, MLVSS, SV30" },
    { value: "M.Sc.", label: "Environmental Sciences · GNDU Amritsar" },
    { value: "PCB", label: "Monthly Compliance & Audit Reporting" },
  ],
};

export const experiences: ExperienceItem[] = [
  {
    id: "kudos-associate",
    role: "Environmental Associate",
    organization: "Kudos Chemie Ltd. (UPL Group)",
    location: "Derabassi, Punjab",
    period: "01 June 2026 – Present",
    type: "Full-Time",
    badge: "ZLD Lab In-Charge",
    highlights: [
      "Serving as ZLD Lab In-Charge, directing daily laboratory operations, sampling schedules, and analytical monitoring for the Zero Liquid Discharge (ZLD) plant.",
      "Performing routine wastewater and effluent testing across COD, BOD, TSS, TDS, pH, MLSS, MLVSS, and SV30 parameters using spectrophotometer and standard lab protocols.",
      "Collecting and analyzing effluent samples from Multiple Effect Evaporator (MEE) streams and chemical production plants to verify treatment efficiency.",
      "Maintaining environmental compliance datasets and assisting in compiling monthly statutory environmental reports for Pollution Control Board (PCB) submission.",
      "Participating in internal environmental and water audits to strengthen water recovery and plant sustainability initiatives.",
      "Managing hazardous waste handling, storage documentation, and regulatory compliance records.",
      "Monitoring site PPE compliance and adhering to the plant Work Permit System to uphold safe operational practices.",
    ],
  },
  {
    id: "kudos-apprentice",
    role: "Apprentice — Environmental Management",
    organization: "Kudos Chemie Ltd. (UPL Group)",
    location: "Derabassi, Punjab",
    period: "16 June 2025 – 31 May 2026",
    type: "Apprenticeship",
    badge: "Industrial Training",
    highlights: [
      "Built foundational industrial experience in environmental management and industrial pollution control within a chemical manufacturing facility.",
      "Assisted in routine wastewater and effluent sampling, laboratory analysis, and statutory compliance documentation.",
      "Developed hands-on operational understanding of end-to-end wastewater treatment, ZLD recovery loops, and MEE performance monitoring.",
    ],
  },
  {
    id: "ppcb-training",
    role: "Summer Training Program",
    organization: "Punjab Pollution Control Board (PPCB)",
    location: "Jalandhar, Punjab",
    period: "07 June – 05 July 2024",
    type: "Training",
    badge: "Regulatory Zonal Lab",
    highlights: [
      "Conducted environmental monitoring and laboratory analysis of ambient air, water, and wastewater samples at the PPCB zonal laboratory.",
      "Gained practical exposure to regulatory laboratory techniques, QA/QC documentation, and standardized environmental assessment protocols.",
    ],
  },
];

export const labParameters: LabParameter[] = [
  {
    code: "COD",
    name: "Chemical Oxygen Demand",
    category: "Organic Load",
    purpose: "Quantifies total oxygen equivalent of organic matter in industrial effluent.",
    context: "Routine plant & ZLD inlet/outlet verification via spectrophotometer.",
  },
  {
    code: "BOD",
    name: "Biochemical Oxygen Demand",
    category: "Organic Load",
    purpose: "Measures biodegradable organic load treated across biological aeration stages.",
    context: "Tracks biological treatment efficiency and discharge compliance.",
  },
  {
    code: "TSS",
    name: "Total Suspended Solids",
    category: "Solids & Clarity",
    purpose: "Determines undissolved particulate matter in process water and clarifier overflow.",
    context: "Protects downstream RO membranes and MEE heat-transfer surfaces.",
  },
  {
    code: "TDS",
    name: "Total Dissolved Solids",
    category: "Solids & Clarity",
    purpose: "Monitors dissolved ionic & salt concentration across RO and MEE stages.",
    context: "Critical indicator for Zero Liquid Discharge recovery and brine concentration.",
  },
  {
    code: "pH",
    name: "Acidity / Alkalinity Balance",
    category: "Chemical Balance",
    purpose: "Controls chemical neutralization and optimal microbial activity in ETP tanks.",
    context: "Continuous monitoring across equalization, aeration, and MEE condensate.",
  },
  {
    code: "MLSS",
    name: "Mixed Liquor Suspended Solids",
    category: "Biological Control",
    purpose: "Measures active biomass concentration inside the aeration basin.",
    context: "Maintains balanced F/M ratio for stable biological effluent degradation.",
  },
  {
    code: "MLVSS",
    name: "Mixed Liquor Volatile Suspended Solids",
    category: "Biological Control",
    purpose: "Quantifies the active organic microbial fraction within total MLSS.",
    context: "Distinguishes viable microorganisms from inert inorganic solids.",
  },
  {
    code: "SV30",
    name: "30-Minute Sludge Volume",
    category: "Biological Control",
    purpose: "Evaluates sludge settleability and clarifier compaction characteristics.",
    context: "Early warning check against sludge bulking and secondary clarifier carryover.",
  },
];

export const skills: SkillItem[] = [
  {
    name: "ZLD & Wastewater Treatment",
    category: "Wastewater & ZLD",
    detail: "End-to-end lab oversight of Zero Liquid Discharge streams, ETP stages, and effluent recovery.",
  },
  {
    name: "MEE Monitoring & Sampling",
    category: "Wastewater & ZLD",
    detail: "Routine effluent sampling and analytical tracking for Multiple Effect Evaporator plants.",
  },
  {
    name: "COD / BOD / TSS / TDS Analysis",
    category: "Wastewater & ZLD",
    detail: "Daily quantitative testing of effluent load and dissolved/suspended solids profiles.",
  },
  {
    name: "MLSS / MLVSS / SV30 & pH",
    category: "Wastewater & ZLD",
    detail: "Biological reactor health monitoring, sludge settleability checks, and neutralization control.",
  },
  {
    name: "Spectrophotometer Operation",
    category: "Wastewater & ZLD",
    detail: "Precision colorimetric environmental analysis and structured laboratory log maintenance.",
  },
  {
    name: "PCB Compliance & Reporting",
    category: "Compliance & Audits",
    detail: "Data compilation and monthly statutory environmental report preparation for Pollution Control Board.",
  },
  {
    name: "Environmental & Water Audits",
    category: "Compliance & Audits",
    detail: "Supporting plant-wide environmental and water audits for resource conservation and compliance.",
  },
  {
    name: "Hazardous Waste Management",
    category: "Compliance & Audits",
    detail: "Compliant handling, storage tracking, manifest documentation, and regulatory alignment.",
  },
  {
    name: "Environmental Monitoring & Assessment",
    category: "Compliance & Audits",
    detail: "Ambient air, water, wastewater, and soil baseline assessment using standard protocols.",
  },
  {
    name: "PPE Compliance Monitoring",
    category: "Safety & Operations",
    detail: "Regular site safety checks to reinforce personal protective equipment standards.",
  },
  {
    name: "Work Permit System",
    category: "Safety & Operations",
    detail: "Working knowledge of industrial Work Permit procedures and safe site execution protocols.",
  },
  {
    name: "MS Word, Excel & Documentation",
    category: "Safety & Operations",
    detail: "Structured test record keeping, compliance trend sheets, and audit-ready reporting.",
  },
];

export const education: EducationItem[] = [
  {
    degree: "M.Sc. Environmental Sciences",
    institution: "Guru Nanak Dev University, Amritsar, Punjab",
    period: "2023 – 2025",
    score: "CGPA: 7.16",
  },
  {
    degree: "B.Sc. Zoology",
    institution: "Himachal Pradesh University, Shimla, H.P.",
    period: "2020 – 2023",
    score: "CGPA: 6.50",
  },
  {
    degree: "Senior Secondary (XII)",
    institution: "H.P. Board of School Education, Kangra, H.P.",
    period: "2020",
    score: "77.0%",
  },
  {
    degree: "Matriculation (X)",
    institution: "H.P. Board of School Education, Kangra, H.P.",
    period: "2018",
    score: "90.2%",
  },
];

export const academicProject = {
  title: "Assessment of Physico-Chemical Properties of Soil",
  location: "Kahnuwan Block, District Gurdaspur",
  summary:
    "Field-to-lab investigation evaluating agricultural soil health across multiple farming plots to guide fertility management and crop suitability.",
  highlights: [
    "Collected representative soil samples across multiple agricultural fields in Kahnuwan Block.",
    "Measured core physico-chemical indicators including pH, moisture content, organic matter, and nutrient levels.",
    "Interpreted analytical findings to assess soil fertility status and crop suitability.",
  ],
  metrics: ["Soil pH", "Moisture Content", "Organic Matter", "Nutrient Profile"],
};

export const workshops = [
  {
    title: "Interdisciplinary Workshop on Climate Change and Environmental Degradation",
    year: "2025",
    type: "Workshop",
  },
  {
    title: 'Two-day National Seminar — "Act Local to Go Global: A Step towards Sustainable Future"',
    year: "25–26 August 2023",
    type: "National Seminar",
  },
  {
    title: "Seminar Presentation on Bioremediation (M.Sc. Semester II)",
    year: "2024",
    type: "Academic Seminar",
  },
];

export const additionalActivities = [
  "Member of the Society of Botanical and Environmental Sciences.",
  "One-week Scout and Guide (Rover & Ranger) Camp, STC Rewalsar, Mandi (Pre-RDC Selection, 2022).",
  "One-week NSS Winter Camp, WRS Government College, Dehri (2022).",
  "Skill Competency Certificate Programs: Basic English for Employability, Generic Skills for Employability, and Planning for Basic Entrepreneurial Activity.",
  "Participant in Inter-Departmental Cricket Tournament (Men), 2023–24 (4th position).",
];

export const languages: LanguageItem[] = [
  { name: "Hindi", level: "Native" },
  { name: "English", level: "Fluent" },
  { name: "Punjabi", level: "Fluent" },
];
