import projectsData from "@/data/projects.json";

export interface ProjectDetail {
  slug: string;
  title: string;
  highlightWord: string;
  tagline: string;
  category: string;
  status: string;
  heroDescription: string;
  badges: string[];
  demoUrl: string;
  repoUrl: string;
  overview: {
    about: string;
    problem: string;
    solution: string;
    role: string;
    timeline: string;
    domain: string;
  };
  keyFeatures: {
    title: string;
    description: string;
    icon: string;
  }[];
  architecture: {
    externalIntegrations: string;
    steps: {
      title: string;
      subtitle: string;
      icon: string;
    }[];
  };
  techStack: {
    name: string;
    category: string;
    iconKey: string;
  }[];
  challenges: {
    title: string;
    solution: string;
  }[];
  results: {
    metric: string;
    label: string;
    icon: string;
  }[];
  gallery: {
    title: string;
    subtitle: string;
    type: string;
  }[];
}

export function getAllProjects(): ProjectDetail[] {
  return projectsData as ProjectDetail[];
}

export function getProjectBySlug(slug: string): ProjectDetail | undefined {
  return (projectsData as ProjectDetail[]).find((p) => p.slug === slug);
}

export function getAdjacentProjects(slug: string): {
  prevProject: ProjectDetail;
  nextProject: ProjectDetail;
} {
  const projects = getAllProjects();
  const currentIndex = projects.findIndex((p) => p.slug === slug);
  const safeIndex = currentIndex === -1 ? 0 : currentIndex;

  const prevIndex = (safeIndex - 1 + projects.length) % projects.length;
  const nextIndex = (safeIndex + 1) % projects.length;

  return {
    prevProject: projects[prevIndex],
    nextProject: projects[nextIndex],
  };
}
