export type RealityCategory =
  | "On the Road"
  | "On the Rails"
  | "Shared Spaces"
  | "Noise and Consideration";

export interface RealityStory {
  id: string;
  cardNumber: string;
  category: RealityCategory;
  statistic: string;
  unit: string;
  subStat?: string;
  geography: string;
  period: string;
  title: string;
  reflection: string;
  fullReflection: string;
  callToAction: string;
  context?: string;
  sourceOrg: string;
  sourceUrl?: string;
  archivedNote?: string;
  verified: boolean;
  imageUrl: string;
  imageAlt: string;
}

export const REALITY_STORIES: RealityStory[] = [
  {
    id: "wrong-side-driving",
    cardNumber: "01",
    category: "On the Road",
    statistic: "10,434",
    unit: "challans issued for wrong-side driving",
    geography: "Delhi (City-level enforcement)",
    period: "September 20–26, 2026 (7-day drive)",
    title: "Story 1: Wrong-side driving",
    reflection: "Is saving a few minutes worth putting another life at risk?",
    fullReflection:
      "Wrong-side driving is not a shortcut. It puts other road users at risk and makes the roads less safe for everyone.",
    callToAction: "Follow the road.",
    context:
      "Targeted enforcement drive conducted by Delhi Traffic Police, not a national estimate.",
    sourceOrg: "Delhi Traffic Police Official Update",
    sourceUrl:
      "https://www.facebook.com/dtptraffic/posts/delhi-traffic-police-intensified-enforcement-from-20092026-to-26092026-issuing-1/1612014140970589/",
    verified: true,
    imageUrl: "/reality/card-01-wrong-side.jpg",
    imageAlt:
      "Delhi traffic police officer regulating urban road traffic and stopping a wrong-side vehicle",
  },
  {
    id: "railway-linen-theft",
    cardNumber: "02",
    category: "On the Rails",
    statistic: "1.27 Crore",
    unit: "linen items reported missing",
    subStat: "₹104.51 Crore loss",
    geography: "54 Railway Divisions (India)",
    period: "January 2022 to May 2026",
    title: "Story 4: Stealing railway linen",
    reflection: "Public property. Personal responsibility.",
    fullReflection:
      "Railway linen is not a souvenir. It is a public service paid for and shared by millions of passengers.",
    callToAction:
      "Use public property responsibly. Leave it for the next passenger.",
    context:
      "The figures were compiled from RTI responses across 54 railway divisions. Items included bedsheets, towels, pillow covers, blankets, and pillows.",
    sourceOrg: "Indian Railways RTI / The Indian Express & Hindustan Times",
    sourceUrl:
      "https://indianexpress.com/article/express-exclusive/indian-railways-ac-coach-linen-theft-rti-10783524/",
    verified: true,
    imageUrl: "/reality/card-02-railway-linen.jpg",
    imageAlt:
      "Indian Railways passenger train travelling along electrified tracks through green countryside",
  },
  {
    id: "municipal-waste-gap",
    cardNumber: "03",
    category: "Shared Spaces",
    statistic: "1,85,195",
    unit: "tonnes per day of solid waste generated in India",
    subStat: "31,456 TPD unrecorded treatment gap",
    geography: "National (All Indian States & UTs)",
    period: "2023–24",
    title: "Story 8: Open dumping and municipal waste",
    reflection: "What happens to the waste after it leaves our hands?",
    fullReflection:
      "Waste does not disappear when we throw it away. How we segregate, dispose of and manage it matters.",
    callToAction:
      "Segregate waste. Use designated bins. Keep public spaces clean.",
    context:
      "This is an aggregate waste-management accounting gap between generated waste and recorded treatment/landfilling. It should not be represented as the quantity personally littered by citizens.",
    sourceOrg: "CPCB / Ministry of Environment, Forest & Climate Change",
    archivedNote: "Primary report reference table under verification.",
    verified: true,
    imageUrl: "/reality/card-03-solid-waste.jpg",
    imageAlt:
      "Indian public park with green waste bins and citizens disposing of waste responsibly",
  },
  {
    id: "noise-pollution",
    cardNumber: "04",
    category: "Noise and Consideration",
    statistic: "55 / 45 dB",
    unit: "official residential noise limit standards",
    subStat: "Daytime max: 55 dB(A) • Night: 45 dB(A)",
    geography: "National Standards (Residential Zones)",
    period: "Continuous statutory threshold",
    title: "Story 9: Loud music and noise pollution",
    reflection:
      "Your celebration should not become someone else's disturbance.",
    fullReflection:
      "Noise affects people differently, including children, older people, patients and those who need rest.",
    callToAction: "Celebrate responsibly. Keep the volume considerate.",
    context:
      "Loudspeaker use is strictly restricted between 10:00 PM and 6:00 AM under Noise Pollution (Regulation and Control) Rules.",
    sourceOrg: "Central Pollution Control Board (CPCB)",
    sourceUrl:
      "https://cpcb.nic.in/displaypdf.php?id=Tm9pc2UtU3RhbmRhcmRzL0F1dGhvcml0eUxpc3QucGRm",
    verified: true,
    imageUrl: "/reality/card-04-noise-pollution.jpg",
    imageAlt:
      "Indian outdoor evening gathering with a loudspeaker in an urban neighbourhood",
  },
  {
    id: "train-stone-pelting",
    cardNumber: "05",
    category: "On the Rails",
    statistic: "7,971",
    unit: "stone-pelting incidents on trains",
    subStat: "4,549 arrests • ₹5.79 crore coach repairs",
    geography: "National Railway Network (including Vande Bharat)",
    period: "2023 to February 2025",
    title: "Story 5: Stone-pelting on trains",
    reflection: "One reckless act can put hundreds of lives at risk.",
    fullReflection:
      "A moving train is carrying people, families and livelihoods. Throwing stones at it is not mischief; it can cause serious injury and damage.",
    callToAction: "Protect public transport. Never endanger passengers.",
    context:
      "Official government reporting submitted regarding damages and passenger safety incidents across railway zones.",
    sourceOrg: "Ministry of Railways / Deccan Herald & ThePrint",
    sourceUrl:
      "https://theprint.in/india/7971-stone-pelting-cases-on-trains-including-vande-bharat-reported-since-2023-4549-people-arrested-govt/2554742/",
    verified: true,
    imageUrl: "/reality/card-05-stone-pelting.jpg",
    imageAlt:
      "Indian passenger train at a railway station platform with a railway safety sign in the foreground",
  },
  {
    id: "unpaid-challans",
    cardNumber: "06",
    category: "On the Road",
    statistic: "1,421",
    unit: "vehicles with 100+ pending challans",
    geography: "Delhi",
    period: "November 2026",
    title: "Story 2: Unpaid traffic challans",
    reflection: "How many times can we ignore the same rule?",
    fullReflection:
      "Traffic rules are not optional. Repeated violations affect the safety and convenience of everyone using the road.",
    callToAction:
      "Respect the rules. Clear your challans. Drive responsibly.",
    context:
      "Identified during municipal traffic enforcement tracking vehicles with chronic repeat non-compliance.",
    sourceOrg: "Delhi Traffic Police reporting (November 2026)",
    archivedNote: "Source record archived.",
    verified: true,
    imageUrl: "/reality/card-06-unpaid-challans.jpg",
    imageAlt:
      "Traffic police officer inspecting vehicle registration and challan records on a Delhi road",
  },
  {
    id: "high-beam-misuse",
    cardNumber: "07",
    category: "On the Road",
    statistic: "High-Beam",
    unit: "Hazardous urban glare & aftermarket misuse",
    geography: "National urban corridors",
    period: "Ongoing nationwide issue",
    title: "Story 3: High-beam misuse",
    reflection: "Your headlights should help others see, not blind them.",
    fullReflection:
      "Using high beams unnecessarily within city limits and installing excessively bright aftermarket headlights can impair the vision of oncoming drivers.",
    callToAction: "Dip your lights. Respect the road.",
    context:
      "Excessive use inside city limits and aftermarket high-intensity conversions severely impair oncoming drivers' peripheral sight. Delhi enforcement figure and proposed national headlight-standard changes pending final regulatory notification.",
    sourceOrg: "National Road Safety Assessment & Traffic Directives",
    archivedNote: "Source record archived.",
    verified: true,
    imageUrl: "/reality/card-07-high-beam.jpg",
    imageAlt:
      "Evening Indian urban road showing bright oncoming vehicle headlights and traffic glare",
  },
  {
    id: "unauthorised-travel",
    cardNumber: "08",
    category: "On the Rails",
    statistic: "18.03 Lakh",
    unit: "unauthorised or irregular travel cases",
    subStat: "₹140.81 Crore penalties recovered",
    geography: "Central Railway Zone",
    period: "April to August 2026 (5 months)",
    title: "Story 6: Unauthorised train travel",
    reflection:
      "Is it fair to make others pay for what we choose not to?",
    fullReflection:
      "Public transport infrastructure thrives when everyone pays their fair share. Taking seats without entitlement denies paying passengers their comfort.",
    callToAction: "Buy the right ticket. Respect fellow passengers.",
    context:
      "The figures include unauthorised or improper ticket category cases and should not be described exclusively as passengers travelling without any ticket.",
    sourceOrg: "Central Railway Enforcement / Whispers in the Corridors",
    sourceUrl:
      "https://whispersinthecorridors.in/news/central-railway-collects-40-higher-ticketless-travel-fines",
    verified: true,
    imageUrl: "/reality/card-08-unauthorised-travel.jpg",
    imageAlt:
      "Indian railway station platform with passenger coaches and ticket inspection",
  },
  {
    id: "spitting-defacing",
    cardNumber: "09",
    category: "Shared Spaces",
    statistic: "12,265",
    unit: "cases of spitting & unhygienic behaviour",
    subStat: "₹27 Lakh collected in fines",
    geography: "34 Mumbai Suburban Railway Stations",
    period: "April to July 2026",
    title: "Story 7: Spitting and defacing public infrastructure",
    reflection: "Why should someone else have to clean up after us?",
    fullReflection:
      "Public spaces belong to everyone. Keeping them clean is a shared responsibility.",
    callToAction: "Don't spit. Don't stain. Respect shared spaces.",
    context:
      "Enforcement records from Western Railway monitoring station cleanliness and civic hygiene infractions.",
    sourceOrg: "Western Railway Reporting (2026)",
    archivedNote: "Source record archived.",
    verified: true,
    imageUrl: "/reality/card-09-spitting-hygiene.jpg",
    imageAlt:
      "Sanitation staff maintaining cleanliness near public waste bins on an Indian railway platform",
  },
];
