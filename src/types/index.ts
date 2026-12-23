export type SectionType =
  | 'hero' | 'about' | 'featuredProjects' | 'projectGrid' | 'projectList'
  | 'experience' | 'skills' | 'services' | 'testimonials' | 'clientLogos'
  | 'statistics' | 'imageGallery' | 'videoShowcase' | 'awards' | 'education'
  | 'contact' | 'socialLinks' | 'customText' | 'cta' | 'footer';

export interface SectionConfig {
  id: string;
  type: SectionType;
  variant: string;
  hidden?: boolean;
  props: Record<string, any>;
  style?: {
    background?: string;
    color?: string;
    paddingY?: number;
    paddingX?: number;
    align?: 'left' | 'center' | 'right';
    columns?: number;
  };
}

export interface PortfolioPage {
  id: string;
  title: string;
  slug: string;
  isHomepage: boolean;
  showInNav: boolean;
  seo?: { title?: string; description?: string; image?: string };
  sections: SectionConfig[];
}

export interface ProjectCaseStudySection {
  id: string;
  title: string;
  content: string;
  layout?: 'text' | 'image-left' | 'image-right' | 'gallery';
}

export interface Project {
  id: string;
  title: string;
  slug: string;
  shortDescription: string;
  fullDescription: string;
  category: string;
  role: string;
  client?: string;
  year: string;
  duration?: string;
  coverImage?: string;
  gallery: string[];
  externalUrl?: string;
  technologies: string[];
  skills: string[];
  status: 'draft' | 'published' | 'archived';
  featured: boolean;
  caseStudySections: ProjectCaseStudySection[];
  createdAt: number;
  updatedAt: number;
}

export interface PortfolioTheme {
  primary: string;
  secondary: string;
  accent: string;
  background: string;
  surface: string;
  text: string;
  mutedText: string;
  border: string;
  headingFont: string;
  bodyFont: string;
  displayScale: number;
  bodyScale: number;
  lineHeight: number;
  letterSpacing: number;
  contentWidth: number;
  gridColumns: number;
  sectionSpacing: number;
  borderRadius: number;
  transitionSpeed: number;
}

export interface NavItem {
  id: string;
  label: string;
  type: 'page' | 'section' | 'external';
  target: string;
  visible: boolean;
}

export interface Profile {
  name: string;
  title: string;
  avatar?: string;
  bio: string;
  location: string;
  email: string;
  phone?: string;
  website?: string;
  social: { label: string; url: string }[];
  skills: string[];
  services: string[];
  experience: { role: string; company: string; period: string; description?: string }[];
  education: { degree: string; institution: string; period: string }[];
}

export interface Portfolio {
  id: string;
  slug: string;
  name: string;
  profession: string;
  direction: string;
  templateId?: string;
  pages: PortfolioPage[];
  theme: PortfolioTheme;
  navigation: NavItem[];
  projects: Project[];
  profile: Profile;
  seo: { title: string; description: string; socialImage?: string };
  createdAt: number;
  updatedAt: number;
}

export interface MediaAsset {
  id: string;
  name: string;
  mime: string;
  size: number;
  dataUrl: string;
  alt?: string;
  category?: string;
  createdAt: number;
}

export interface EditorHistoryEntry {
  id: string;
  portfolioId: string;
  snapshot: Portfolio;
  timestamp: number;
  label: string;
}

export interface DesignPreset {
  id: string;
  name: string;
  theme: PortfolioTheme;
}

export interface Template {
  id: string;
  name: string;
  category: string;
  description: string;
  direction: string;
  theme: PortfolioTheme;
  pageFactory: () => PortfolioPage[];
}

export interface LocalContactSubmission {
  id: string;
  portfolioId: string;
  name: string;
  email: string;
  message: string;
  createdAt: number;
}
