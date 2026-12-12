import {
  Users,
  GraduationCap,
  BarChart3,
  HandHeart,
  Network,
} from "lucide-react";

export interface InitiativeItem {
  number: string;
  status: "Proposed";
  name: string;
  description: string;
  domain: string;
  imageUrl: string;
  imageAlt: string;
  imagePosition?: string;
  icon: typeof Users;
}

export interface RoadmapMilestone {
  stageNumber: string;
  period: string;
  stage: string;
  description: string;
  status: "Current Phase" | "Planned Horizon";
}

export const LONG_TERM_INITIATIVES: InitiativeItem[] = [
  {
    number: "01",
    status: "Proposed",
    name: "Own It Fellowship",
    description:
      "Identifying and developing young Indians who want to lead civic transformation and contribute to their communities and the country.",
    domain: "Youth Leadership & Field Action",
    imageUrl: "/why/planting.jpg",
    imageAlt:
      "Young Indian volunteers and student leaders working together on a community tree-planting initiative",
    imagePosition: "object-[center_28%]",
    icon: Users,
  },
  {
    number: "02",
    status: "Proposed",
    name: "Own It Academy",
    description:
      "Making citizenship education, constitutional values, and responsible behaviour an integral part of school and college learning.",
    domain: "Civic Curriculum & Learning Labs",
    imageUrl: "/why/pillar-student.jpg",
    imageAlt:
      "Indian college student reading and participating in civic learning outdoors",
    imagePosition: "object-[center_22%]",
    icon: GraduationCap,
  },
  {
    number: "03",
    status: "Proposed",
    name: "Own It Civic Lab",
    description:
      "Researching civic behaviour, behavioural nudges, and discovering data-driven ways to encourage positive social change.",
    domain: "Behavioural Science & Public Policy",
    imageUrl: "/about/rashtrapati-bhavan.jpg",
    imageAlt:
      "Public policy and institutional governance backdrop in New Delhi",
    imagePosition: "object-center",
    icon: BarChart3,
  },
  {
    number: "04",
    status: "Proposed",
    name: "Own Community Action",
    description:
      "Enabling citizens to translate awareness and good intentions into meaningful local neighbourhood action.",
    domain: "Grassroots Projects & Resident Groups",
    imageUrl: "/campaigns/theme-05-cleanliness.jpg",
    imageAlt:
      "Indian neighbourhood residents participating in a local cleanliness and waste segregation initiative",
    imagePosition: "object-[center_30%]",
    icon: HandHeart,
  },
  {
    number: "05",
    status: "Proposed",
    name: "Own It India Network",
    description:
      "Connecting individuals, institutions, and civic champions who share an uncompromising commitment to responsible citizenship.",
    domain: "National Coalition & Exchange",
    imageUrl: "/why/pillar-community.jpg",
    imageAlt:
      "Diverse group of Indian youth, volunteers and community representatives in a collaborative gathering",
    imagePosition: "object-[center_28%]",
    icon: Network,
  },
];

export const ROADMAP_MILESTONES: RoadmapMilestone[] = [
  {
    stageNumber: "01",
    period: "2026–27",
    stage: "Establish",
    description:
      "Build the movement, digital presence, campaigns, evidence database, and an engaged initial civic community.",
    status: "Current Phase",
  },
  {
    stageNumber: "02",
    period: "2027–30",
    stage: "Pilot",
    description:
      "Develop and test initial fellowship cohorts, school education modules, civic research briefs, and community action pilots.",
    status: "Planned Horizon",
  },
  {
    stageNumber: "03",
    period: "2030–35",
    stage: "Expand",
    description:
      "Grow nationwide programmes, institutional partnerships with universities, open-source learning resources, and regional chapters.",
    status: "Planned Horizon",
  },
  {
    stageNumber: "04",
    period: "2035–40",
    stage: "Deepen",
    description:
      "Strengthen hyper-local models, longitudinal behavioural research, and municipal citizen-participation mechanisms.",
    status: "Planned Horizon",
  },
  {
    stageNumber: "05",
    period: "2040–47",
    stage: "Contribute",
    description:
      "Help embed responsible citizenship into everyday culture, institutional norms, and civic education for a Viksit Bharat.",
    status: "Planned Horizon",
  },
];
