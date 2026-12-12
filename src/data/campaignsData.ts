import {
  CarFront,
  TrainFront,
  Trees,
  Volume2,
  Recycle,
  HeartHandshake,
} from "lucide-react";

export interface CampaignThemeItem {
  number: string;
  category: string;
  title: string;
  tagline: string;
  description: string;
  commitment: string;
  imageUrl: string;
  imageAlt: string;
  imagePosition?: string;
  icon: typeof CarFront;
}

export interface ContentSeriesItem {
  number: string;
  categoryTag: string;
  format: string;
  title: string;
  description: string;
  imageUrl: string;
  imageAlt: string;
  imagePosition?: string;
}

export const CAMPAIGN_THEMES_DATA: CampaignThemeItem[] = [
  {
    number: "01",
    category: "On the Road",
    title: "Less Horn. More Sense.",
    tagline: "Drive with patience, arrive with dignity.",
    description:
      "Encouraging responsible driving, traffic discipline, pedestrian safety, appropriate headlight use and respect for road rules.",
    commitment:
      "Commit to no unnecessary honking and dip your high-beams inside the city.",
    imageUrl: "/reality/card-01-wrong-side.jpg",
    imageAlt:
      "Indian urban traffic with a traffic police officer managing vehicles and road users",
    imagePosition: "object-[center_30%]",
    icon: CarFront,
  },
  {
    number: "02",
    category: "On the Rails",
    title: "Your Train. Your Responsibility.",
    tagline: "Cherish public mobility like your home.",
    description:
      "Promoting responsible passenger behaviour, protection of public property, cleanliness and safe travel.",
    commitment:
      "Protect train amenities, buy correct tickets, and never deface coaches.",
    imageUrl: "/reality/card-08-unauthorised-travel.jpg",
    imageAlt:
      "Indian passenger train at a railway platform with passengers and railway infrastructure",
    imagePosition: "object-[center_30%]",
    icon: TrainFront,
  },
  {
    number: "03",
    category: "Shared Spaces",
    title: "My Street, My Responsibility.",
    tagline: "Public roads are not dump yards.",
    description:
      "Encouraging people to keep neighbourhoods, parks, markets and public spaces clean.",
    commitment:
      "Never litter or spit. Carry trash until you find a designated bin.",
    imageUrl: "/why/dustbin.jpg",
    imageAlt:
      "Indian citizen maintaining a clean public park by disposing waste into a green dustbin",
    imagePosition: "object-[center_20%]",
    icon: Trees,
  },
  {
    number: "04",
    category: "Noise and Consideration",
    title: "Let Others Live in Peace.",
    tagline: "Joy shouldn't rob someone's rest.",
    description:
      "Promoting responsible use of loudspeakers, music, horns and other sources of noise.",
    commitment:
      "Adhere to the 10 PM decibel limits and respect hospital/quiet zones.",
    imageUrl: "/reality/card-04-noise-pollution.jpg",
    imageAlt:
      "Indian neighbourhood evening gathering with loudspeaker in a documentary style",
    imagePosition: "object-[center_35%]",
    icon: Volume2,
  },
  {
    number: "05",
    category: "Cleanliness and Waste",
    title: "Your Waste. Your Responsibility.",
    tagline: "Segregate at source, sustain the city.",
    description:
      "Encouraging waste segregation, responsible disposal and respect for public spaces.",
    commitment:
      "Segregate wet and dry waste daily at your home and workplace.",
    imageUrl: "/campaigns/theme-05-cleanliness.jpg",
    imageAlt:
      "Indian citizens segregating waste into green and blue municipal dustbins",
    imagePosition: "object-[center_30%]",
    icon: Recycle,
  },
  {
    number: "06",
    category: "Respect and Empathy",
    title: "Respect Every Person.",
    tagline: "Civic pride is rooted in mutual dignity.",
    description:
      "Promoting patience, dignity, consideration and empathy in everyday interactions.",
    commitment:
      "Queue patiently, give way to elders & ambulances, and treat service workers with courtesy.",
    imageUrl: "/why/elderly.jpg",
    imageAlt:
      "Young Indian citizen respectfully assisting an elderly woman along a city footpath",
    imagePosition: "object-[center_20%]",
    icon: HeartHandshake,
  },
];

export const CONTENT_SERIES_DATA: ContentSeriesItem[] = [
  {
    number: "01",
    categoryTag: "Micro-Drama",
    format: "Video Shorts (30–60s)",
    title: "Think About It",
    description:
      "Short videos built around everyday situations that provoke reflection and mirror our daily public habits.",
    imageUrl: "/campaigns/series-01-micro-drama.jpg",
    imageAlt: "Cinematic Indian street-life storytelling scene at golden hour",
    imagePosition: "object-center",
  },
  {
    number: "02",
    categoryTag: "Civic Explainer",
    format: "Infographic Reels",
    title: "India in 60 Seconds",
    description:
      "Accessible, high-impact explainers on citizenship, civic infrastructure, taxpayer economics, and public life.",
    imageUrl: "/campaigns/series-02-civic-explainer.jpg",
    imageAlt: "Modern Indian urban metro and sunlit civic avenue infrastructure",
    imagePosition: "object-center",
  },
  {
    number: "03",
    categoryTag: "Action Habit",
    format: "Weekly Habit Cards",
    title: "One Small Change",
    description:
      "Practical micro-actions and civic habits that individuals can adopt immediately with zero friction.",
    imageUrl: "/campaigns/series-03-action-habit.jpg",
    imageAlt: "Indian commuters standing in an orderly queue in daylight",
    imagePosition: "object-[center_28%]",
  },
  {
    number: "04",
    categoryTag: "Data Byte",
    format: "Evidence Cards",
    title: "Did You Know?",
    description:
      "Verified facts, RTI inquiries, and statistics revealing the true collective cost of everyday behaviour.",
    imageUrl: "/about/rashtrapati-bhavan.jpg",
    imageAlt: "Editorial data journalism brief on Indian public institutions and civic records",
    imagePosition: "object-center",
  },
  {
    number: "05",
    categoryTag: "Philosophy & Essays",
    format: "Long-form Journal",
    title: "The Citizen Within",
    description:
      "In-depth editorial reflections and dialogues on ethics, constitutional morality, and responsible nationhood.",
    imageUrl: "/why/pillar-student.jpg",
    imageAlt: "Indian student reading and reflecting on a campus lawn",
    imagePosition: "object-[center_22%]",
  },
  {
    number: "06",
    categoryTag: "Field Spotlight",
    format: "Mini Documentaries",
    title: "Stories of Change",
    description:
      "Inspiring real-life profiles of everyday individuals, youth collectives, and residential groups making a positive difference.",
    imageUrl: "/why/pillar-community.jpg",
    imageAlt: "Indian community youth volunteers collaborating together on a local civic initiative",
    imagePosition: "object-[center_28%]",
  },
];
