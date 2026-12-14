
export interface Project {
  id: number;
  title: string;
  category: string;
  description: string;
  tags: string[];
  live: string;
  code?: string;
  wide?: boolean;
}

export const projects: Project[] = [
  {
    id: 1,
    title: "Online Everything",
    category: "Web Development",
    description:
      "A modern digital platform designed to provide users with a smooth and accessible online experience.",
    tags: ["Next.js", "React", "Web Development"],
    live: "https://onlineverything.in",
    wide: true,
  },
  {
    id: 2,
    title: "Northwest Automation",
    category: "Business Website",
    description:
      "A professional business website showcasing industrial automation solutions and services.",
    tags: ["Web Development", "UI/UX"],
    live: "https://asplsoftware.com/northwest_automation",
  },
  {
    id: 3,
    title: "The Brand Project",
    category: "Branding & Creative",
    description:
      "A creative digital presence focused on brand identity, visual communication and business growth.",
    tags: ["Design", "Branding", "Frontend"],
    live: "https://thebrandproject.com.au",
  },
  {
    id: 4,
    title: "Newz",
    category: "Web Application",
    description:
      "A modern news platform designed to deliver digital content through a clean and accessible interface.",
    tags: ["React", "Web Development"],
    live: "https://newz.net.au",
    wide: true,
  },
  {
    id: 5,
    title: "Car-bon",
    category: "Business Website",
    description:
      "A digital platform with a professional online presence for its target audience.",
    tags: ["Web Design", "Development"],
    live: "https://Car-bon.com.au",
  },
  {
    id: 6,
    title: "Ganesha Sadan",
    category: "Hospitality Website",
    description:
      "A hospitality website designed to present accommodation information and help visitors explore their stay.",
    tags: ["Web Development", "Responsive Design"],
    live: "https://ganeshasadansrisalam.com",
  },
  {
    id: 7,
    title: "Panchjanyam Resthouse",
    category: "Hospitality Website",
    description:
      "A website for a resthouse, presenting its facilities and accommodation information.",
    tags: ["Web Development", "UI/UX"],
    live: "https://panchjanyamresthouseguruvayur.com",
  },
];
