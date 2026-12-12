export interface RealityItem {
  id: string;
  category: "On the Road" | "On the Rails" | "Shared Spaces" | "Noise and Consideration";
  title: string;
  headline: string;
  statistic: string;
  subStat?: string;
  unit: string;
  period: string;
  geography: string;
  context?: string;
  reflection: string;
  callToAction: string;
  sourceOrg: string;
  sourceUrl?: string;
  verified: boolean;
  notes?: string;
}

export interface CampaignTheme {
  number: string;
  title: string;
  theme: string;
  tagline: string;
  description: string;
  action: string;
}

export interface ContentSeries {
  title: string;
  tag: string;
  description: string;
  format: string;
}

export interface VisionInitiative {
  number: string;
  name: string;
  description: string;
  focusArea: string;
}

export interface RoadmapPhase {
  period: string;
  stage: string;
  description: string;
}

export const SITE_INFO = {
  name: "OWN IT INDIA",
  tagline: "Viksit Bharat begins with Viksit Nagrik.",
  coreMessage: "The India we want begins with us.",
  subheading: "An independent, citizen-led initiative working to promote responsible citizenship and inspire positive behavioural change. Because the choices we make every day shape the country we share.",
  mission: "To inspire and enable responsible citizenship through communication, behavioural change, education, research, leadership development and collective action.",
  vision: "An India where responsible citizenship is an everyday practice, individuals take ownership of their actions and communities actively participate in building a better society.",
};

export const GUIDING_PRINCIPLES = [
  {
    title: "Ownership",
    description: "Begin with what each of us can do. Take responsibility for our actions and their consequences.",
  },
  {
    title: "Respect",
    description: "Recognise that shared spaces and shared lives require consideration, empathy and respect.",
  },
  {
    title: "Participation",
    description: "Move beyond awareness towards meaningful individual and collective contribution.",
  },
  {
    title: "Positive Behavioural Change",
    description: "Encourage change through knowledge, stories, examples and practical action rather than blame or moral policing.",
  },
];

export const REALITY_DATA: RealityItem[] = [
  {
    id: "wrong-side-driving",
    category: "On the Road",
    title: "Story 1: Wrong-side driving",
    headline: "Is saving a few minutes worth putting another life at risk?",
    statistic: "10,434",
    unit: "challans issued for wrong-side driving",
    period: "September 20–26, 2026 (7-day drive)",
    geography: "Delhi (City-level enforcement)",
    context: "Targeted enforcement drive conducted by Delhi Traffic Police, not a national estimate.",
    reflection: "Wrong-side driving is not a shortcut. It puts other road users at risk and makes the roads less safe for everyone.",
    callToAction: "Follow the road.",
    sourceOrg: "Delhi Traffic Police Official Update",
    sourceUrl: "https://www.facebook.com/dtptraffic/posts/delhi-traffic-police-intensified-enforcement-from-20092026-to-26092026-issuing-1/1612014140970589/",
    verified: true,
  },
  {
    id: "unpaid-challans",
    category: "On the Road",
    title: "Story 2: Unpaid traffic challans",
    headline: "How many times can we ignore the same rule?",
    statistic: "1,421",
    unit: "vehicles with 100+ pending challans",
    period: "November 2026",
    geography: "Delhi",
    context: "Identified during municipal traffic enforcement tracking vehicles with chronic repeat non-compliance.",
    reflection: "Traffic rules are not optional. Repeated violations affect the safety and convenience of everyone using the road.",
    callToAction: "Respect the rules. Clear your challans. Drive responsibly.",
    sourceOrg: "Delhi Traffic Police reporting (November 2026)",
    verified: true,
    notes: "Primary source link to be added after verification.",
  },
  {
    id: "high-beam-misuse",
    category: "On the Road",
    title: "Story 3: High-beam misuse",
    headline: "Your headlights should help others see, not blind them.",
    statistic: "High-Beam",
    unit: "Hazardous urban glare & aftermarket misuse",
    period: "Ongoing nationwide issue",
    geography: "National urban corridors",
    context: "Excessive use inside city limits and aftermarket high-intensity conversions severely impair oncoming drivers' peripheral sight.",
    reflection: "Using high beams unnecessarily within city limits and installing excessively bright aftermarket headlights can impair the vision of oncoming drivers.",
    callToAction: "Dip your lights. Respect the road.",
    sourceOrg: "National Road Safety Assessment & Traffic Directives",
    verified: true,
    notes: "Delhi enforcement figure and proposed national headlight-standard changes pending final regulatory notification.",
  },
  {
    id: "railway-linen-theft",
    category: "On the Rails",
    title: "Story 4: Stealing railway linen",
    headline: "Public property. Personal responsibility.",
    statistic: "1.27 Crore",
    subStat: "₹104.51 Crore loss",
    unit: "linen items reported missing",
    period: "January 2022 to May 2026",
    geography: "54 Railway Divisions (India)",
    context: "The figures were compiled from RTI responses across 54 railway divisions. Items included bedsheets, towels, pillow covers, blankets, and pillows.",
    reflection: "Railway linen is not a souvenir. It is a public service paid for and shared by millions of passengers.",
    callToAction: "Use public property responsibly. Leave it for the next passenger.",
    sourceOrg: "Indian Railways RTI / The Indian Express & Hindustan Times",
    sourceUrl: "https://indianexpress.com/article/express-exclusive/indian-railways-ac-coach-linen-theft-rti-10783524/",
    verified: true,
  },
  {
    id: "train-stone-pelting",
    category: "On the Rails",
    title: "Story 5: Stone pelting on trains",
    headline: "One reckless act can put hundreds of lives at risk.",
    statistic: "7,971",
    subStat: "4,549 arrests • ₹5.79 Cr coach repairs",
    unit: "stone-pelting incidents on trains",
    period: "2023 to February 2025",
    geography: "National Railway Network (including Vande Bharat)",
    context: "Official government reporting submitted regarding damages and passenger safety incidents across railway zones.",
    reflection: "A moving train is carrying people, families and livelihoods. Throwing stones at it is not mischief; it can cause serious injury and damage.",
    callToAction: "Protect public transport. Never endanger passengers.",
    sourceOrg: "Ministry of Railways / Deccan Herald & ThePrint",
    sourceUrl: "https://theprint.in/india/7971-stone-pelting-cases-on-trains-including-vande-bharat-reported-since-2023-4549-people-arrested-govt/2554742/",
    verified: true,
  },
  {
    id: "unauthorised-travel",
    category: "On the Rails",
    title: "Story 6: Unauthorised train travel",
    headline: "Is it fair to make others pay for what we choose not to?",
    statistic: "18.03 Lakh",
    subStat: "₹140.81 Crore penalties recovered",
    unit: "unauthorised or irregular travel cases",
    period: "April to August 2026 (5 months)",
    geography: "Central Railway Zone",
    context: "The figures include unauthorised or improper ticket category cases and should not be described exclusively as passengers travelling without any ticket.",
    reflection: "Public transport infrastructure thrives when everyone pays their fair share. Taking seats without entitlement denies paying passengers their comfort.",
    callToAction: "Buy the right ticket. Respect fellow passengers.",
    sourceOrg: "Central Railway Enforcement / Whispers in the Corridors",
    sourceUrl: "https://whispersinthecorridors.in/news/central-railway-collects-40-higher-ticketless-travel-fines",
    verified: true,
  },
  {
    id: "spitting-defacing",
    category: "Shared Spaces",
    title: "Story 7: Spitting and defacing public infrastructure",
    headline: "Why should someone else have to clean up after us?",
    statistic: "12,265",
    subStat: "₹27 Lakh collected in fines",
    unit: "cases of spitting & unhygienic behaviour",
    period: "April to July 2026",
    geography: "34 Mumbai Suburban Railway Stations",
    context: "Enforcement records from Western Railway monitoring station cleanliness and civic hygiene infractions.",
    reflection: "Public spaces belong to everyone. Keeping them clean is a shared responsibility.",
    callToAction: "Don't spit. Don't stain. Respect shared spaces.",
    sourceOrg: "Western Railway Reporting (2026)",
    verified: true,
  },
  {
    id: "municipal-waste-gap",
    category: "Shared Spaces",
    title: "Story 8: Open dumping and municipal waste",
    headline: "What happens to the waste after it leaves our hands?",
    statistic: "1,85,195",
    subStat: "31,456 TPD unrecorded treatment gap",
    unit: "tonnes per day of solid waste generated in India",
    period: "2023–24",
    geography: "National (All Indian States & UTs)",
    context: "This is an aggregate waste-management accounting gap between generated waste and recorded treatment/landfilling. It should not be represented as the quantity personally littered by citizens.",
    reflection: "Waste does not disappear when we throw it away. How we segregate, dispose of and manage it matters.",
    callToAction: "Segregate waste. Use designated bins. Keep public spaces clean.",
    sourceOrg: "CPCB / Ministry of Environment, Forest & Climate Change",
    verified: true,
    notes: "Primary report reference table under verification.",
  },
  {
    id: "noise-pollution",
    category: "Noise and Consideration",
    title: "Story 9: Loud music and noise pollution",
    headline: "Your celebration should not become someone else's disturbance.",
    statistic: "55 / 45 dB",
    subStat: "Daytime max: 55 dB(A) • Night: 45 dB(A)",
    unit: "official residential noise limit standards",
    period: "Continuous statutory threshold",
    geography: "National Standards (Residential Zones)",
    context: "Loudspeaker use is strictly restricted between 10:00 PM and 6:00 AM under Noise Pollution (Regulation and Control) Rules.",
    reflection: "Noise affects people differently, including children, older people, patients and those who need rest.",
    callToAction: "Celebrate responsibly. Keep the volume considerate.",
    sourceOrg: "Central Pollution Control Board (CPCB)",
    sourceUrl: "https://cpcb.nic.in/displaypdf.php?id=Tm9pc2UtU3RhbmRhcmRzL0F1dGhvcml0eUxpc3QucGRm",
    verified: true,
  },
];

export const CAMPAIGN_THEMES: CampaignTheme[] = [
  {
    number: "01",
    title: "On the Road",
    theme: "Less Horn. More Sense.",
    tagline: "Drive with patience, arrive with dignity.",
    description: "Encouraging responsible driving, traffic discipline, pedestrian safety, appropriate headlight use and respect for road rules.",
    action: "Commit to no unnecessary honking and dip your high-beams inside the city.",
  },
  {
    number: "02",
    title: "On the Rails",
    theme: "Your Train. Your Responsibility.",
    tagline: "Cherish public mobility like your home.",
    description: "Promoting responsible passenger behaviour, protection of public property, cleanliness and safe travel.",
    action: "Protect train amenities, buy correct tickets, and never deface coaches.",
  },
  {
    number: "03",
    title: "Shared Spaces",
    theme: "My Street, My Responsibility.",
    tagline: "Public roads are not dump yards.",
    description: "Encouraging people to keep neighbourhoods, parks, markets and public spaces clean.",
    action: "Never litter or spit. Carry trash until you find a designated bin.",
  },
  {
    number: "04",
    title: "Noise and Consideration",
    theme: "Let Others Live in Peace.",
    tagline: "Joy shouldn't rob someone's rest.",
    description: "Promoting responsible use of loudspeakers, music, horns and other sources of noise.",
    action: "Adhere to the 10 PM decibel limits and respect hospital/quiet zones.",
  },
  {
    number: "05",
    title: "Cleanliness and Waste",
    theme: "Your Waste. Your Responsibility.",
    tagline: "Segregate at source, sustain the city.",
    description: "Encouraging waste segregation, responsible disposal and respect for public spaces.",
    action: "Segregate wet and dry waste daily at your home and workplace.",
  },
  {
    number: "06",
    title: "Respect and Empathy",
    theme: "Respect Every Person.",
    tagline: "Civic pride is rooted in mutual dignity.",
    description: "Promoting patience, dignity, consideration and empathy in everyday interactions.",
    action: "Queue patiently, give way to elders & ambulances, and treat service workers with courtesy.",
  },
];

export const CONTENT_SERIES: ContentSeries[] = [
  {
    title: "Think About It",
    tag: "Micro-Drama",
    description: "Short videos built around everyday situations that provoke reflection and mirror our daily public habits.",
    format: "Video Shorts (30–60s)",
  },
  {
    title: "India in 60 Seconds",
    tag: "Civic Explainer",
    description: "Accessible, high-impact explainers on citizenship, civic infrastructure, taxpayer economics, and public life.",
    format: "Infographic Reels",
  },
  {
    title: "One Small Change",
    tag: "Action Habit",
    description: "Practical micro-actions and civic habits that individuals can adopt immediately with zero friction.",
    format: "Weekly Habit Cards",
  },
  {
    title: "Did You Know?",
    tag: "Data Byte",
    description: "Verified facts, RTI inquiries, and statistics revealing the true collective cost of everyday behaviour.",
    format: "Evidence Cards",
  },
  {
    title: "The Citizen Within",
    tag: "Philosophy & Essays",
    description: "In-depth editorial reflections and dialogues on ethics, constitutional morality, and responsible nationhood.",
    format: "Long-form Journal",
  },
  {
    title: "Stories of Change",
    tag: "Field Spotlight",
    description: "Inspiring real-life profiles of everyday individuals, youth collectives, and residential groups making a positive difference.",
    format: "Mini Documentaries",
  },
];

export const VISION_INITIATIVES: VisionInitiative[] = [
  {
    number: "01",
    name: "Own It Fellowship",
    description: "Identifying and developing young Indians who want to lead civic transformation and contribute to their communities and the country.",
    focusArea: "Youth Leadership & Field Action",
  },
  {
    number: "02",
    name: "Own It Academy",
    description: "Making citizenship education, constitutional values, and responsible behaviour an integral part of school and college learning.",
    focusArea: "Civic Curriculum & Learning Labs",
  },
  {
    number: "03",
    name: "Own It Civic Lab",
    description: "Researching civic behaviour, behavioural nudges, and discovering data-driven ways to encourage positive social change.",
    focusArea: "Behavioural Science & Public Policy",
  },
  {
    number: "04",
    name: "Own Community Action",
    description: "Enabling citizens to translate awareness and good intentions into meaningful local neighbourhood action.",
    focusArea: "Grassroots Projects & Resident Groups",
  },
  {
    number: "05",
    name: "Own It India Network",
    description: "Connecting individuals, institutions, and civic champions who share an uncompromising commitment to responsible citizenship.",
    focusArea: "National Coalition & Exchange",
  },
];

export const ROADMAP_PHASES: RoadmapPhase[] = [
  {
    period: "2026–27",
    stage: "Establish",
    description: "Build the movement, digital presence, campaigns, evidence database, and an engaged initial civic community.",
  },
  {
    period: "2027–30",
    stage: "Pilot",
    description: "Develop and test initial fellowship cohorts, school education modules, civic research briefs, and community action pilots.",
  },
  {
    period: "2030–35",
    stage: "Expand",
    description: "Grow nationwide programmes, institutional partnerships with universities, open-source learning resources, and regional chapters.",
  },
  {
    period: "2035–40",
    stage: "Deepen",
    description: "Strengthen hyper-local models, longitudinal behavioural research, and municipal citizen-participation mechanisms.",
  },
  {
    period: "2040–47",
    stage: "Contribute",
    description: "Help embed responsible citizenship into everyday culture, institutional norms, and civic education for a Viksit Bharat.",
  },
];
