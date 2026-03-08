export interface Hero {
  name: string;
  title: string;
  location: string;
  email: string;
  phone: string;
  linkedin: string;
  github: string;
  summary: string;
}

export interface Skill {
  id: number;
  category: string;
  items: string;
}

export interface Experience {
  id: number;
  role: string;
  company: string;
  companyUrl: string;
  period: string;
  desc: string;
}

export interface Project {
  id: number;
  name: string;
  tech: string;
  desc: string;
  githubUrl: string;
  liveUrl: string;
}

export interface Education {
  id: number;
  degree: string;
  school: string;
  schoolUrl: string;
  period: string;
  detail: string;
}

export interface Certification {
  id: number;
  title: string;
  org: string;
  year: string;
  credentialUrl: string;
}

export interface BlogPost {
  id: number;
  category: BlogCategory;
  title: string;
  excerpt: string;
  date: string;
  readTime: string;
  body: string;
  tags: string[];
}

export type BlogCategory = "Tech" | "Science" | "Engineering" | "Artistic" | "Philosophy";

export interface PortfolioData {
  hero: Hero;
  skills: Skill[];
  experience: Experience[];
  projects: Project[];
  education: Education[];
  certifications: Certification[];
  posts: BlogPost[];
}

export interface CategoryConfig {
  color: string;
  bg: string;
  tw: string;     // tailwind text color class
  bgTw: string;   // tailwind bg class
  icon: string;
}
