import type { Metadata } from "next";

import ProjectsHero from "@/components/projects/ProjectsHero";
import ProjectsGrid from "@/components/projects/ProjectGrid";
import ProjectsCTA from "@/components/projects/ProjectsCTX";
import RevealObserver from "@/components/projects/RevealObserver";
import BackButton from "@/components/projects/BackButton";

export const metadata: Metadata = {
  title: "Our Projects | BrandBoomer",
  description:
    "Explore selected websites, business platforms and digital experiences developed by BrandBoomer.",

  alternates: {
    canonical: "https://www.brandboomer.in/projects",
  },

  openGraph: {
    title: "Our Projects | BrandBoomer",
    description:
      "Discover our selected web development and digital projects.",
    url: "https://www.brandboomer.in/projects",
    siteName: "BrandBoomer",
    locale: "en_IN",
    type: "website",
  },
};

export default function ProjectsPage() {
  return (
    <main className="projects-page">
      <RevealObserver />

      <div className="projects-back-wrapper">
        <BackButton />
      </div>

      <ProjectsHero />
      <ProjectsGrid />
      <ProjectsCTA />
    </main>
  );
}