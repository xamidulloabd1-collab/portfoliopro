import type { PortfolioTheme, SectionType } from '@/types';

export const DEFAULT_THEME: PortfolioTheme = {
  primary: '#171717', secondary: '#343434', accent: '#C7F36B',
  background: '#F5F3ED', surface: '#FFFFFF', text: '#171717',
  mutedText: '#6B6B6B', border: '#E5E3DC',
  headingFont: 'Archivo Black', bodyFont: 'DM Sans',
  displayScale: 1, bodyScale: 1, lineHeight: 1.5, letterSpacing: 0,
  contentWidth: 1200, gridColumns: 12, sectionSpacing: 96,
  borderRadius: 4, transitionSpeed: 200,
};

export const DARK_THEME: PortfolioTheme = {
  ...DEFAULT_THEME,
  background: '#0E0E0E', surface: '#1A1A1A',
  text: '#F5F3ED', mutedText: '#AAA69E', border: '#2A2A2A', accent: '#C7F36B',
};

export const EDITORIAL_THEME: PortfolioTheme = {
  ...DEFAULT_THEME,
  background: '#F5F3ED', surface: '#FFFFFF', accent: '#365CE8',
  headingFont: 'Instrument Serif', bodyFont: 'DM Sans', sectionSpacing: 128,
};

export const BRUTALIST_THEME: PortfolioTheme = {
  ...DEFAULT_THEME,
  background: '#F5F3ED', surface: '#171717', text: '#171717',
  accent: '#C7F36B', borderRadius: 0,
  headingFont: 'Archivo Black', sectionSpacing: 80,
};

export const SECTION_LIBRARY: { type: SectionType; label: string; icon: string; description: string }[] = [
  { type: 'hero', label: 'Hero', icon: 'Sparkles', description: 'Katta sarlavha va intro' },
  { type: 'about', label: 'About', icon: 'User', description: 'Shaxsiy hikoya' },
  { type: 'featuredProjects', label: 'Featured Projects', icon: 'Star', description: 'Tanlangan loyihalar' },
  { type: 'projectGrid', label: 'Project Grid', icon: 'LayoutGrid', description: 'Loyihalar to‘ri' },
  { type: 'projectList', label: 'Project List', icon: 'List', description: 'Loyihalar ro‘yxati' },
  { type: 'experience', label: 'Experience Timeline', icon: 'Briefcase', description: 'Ish tajribasi' },
  { type: 'skills', label: 'Skills', icon: 'Wrench', description: 'Ko‘nikmalar' },
  { type: 'services', label: 'Services', icon: 'Layers', description: 'Xizmatlar' },
  { type: 'testimonials', label: 'Testimonials', icon: 'MessageSquare', description: 'Fikrlar' },
  { type: 'clientLogos', label: 'Client Logos', icon: 'Building2', description: 'Mijozlar' },
  { type: 'statistics', label: 'Statistics', icon: 'BarChart3', description: 'Statistika' },
  { type: 'imageGallery', label: 'Image Gallery', icon: 'Images', description: 'Galereya' },
  { type: 'videoShowcase', label: 'Video Showcase', icon: 'Video', description: 'Video' },
  { type: 'awards', label: 'Awards', icon: 'Trophy', description: 'Mukofotlar' },
  { type: 'education', label: 'Education', icon: 'GraduationCap', description: 'Ta’lim' },
  { type: 'contact', label: 'Contact', icon: 'Mail', description: 'Aloqa' },
  { type: 'socialLinks', label: 'Social Links', icon: 'Link', description: 'Ijtimoiy tarmoqlar' },
  { type: 'customText', label: 'Custom Text', icon: 'Type', description: 'Erkin matn' },
  { type: 'cta', label: 'Call to Action', icon: 'Megaphone', description: 'Chaqiruv' },
  { type: 'footer', label: 'Footer', icon: 'Anchor', description: 'Sayt footer' },
];

export function defaultPropsFor(type: string): Record<string, any> {
  switch (type) {
    case 'hero': return { title: 'Your Name', subtitle: 'Creative Developer', ctaLabel: 'View Work', ctaHref: '#work' };
    case 'about': return { text: 'Write your story here.' };
    case 'featuredProjects': return { title: 'Featured Work' };
    case 'projectGrid': return { title: 'All Projects' };
    case 'projectList': return { title: 'Projects' };
    case 'experience': return { title: 'Experience' };
    case 'skills': return { title: 'Skills' };
    case 'services': return { title: 'Services' };
    case 'testimonials': return { title: 'Testimonials', items: [] };
    case 'clientLogos': return { title: 'Clients' };
    case 'statistics': return { items: [{ label: 'Projects', value: '50+' }] };
    case 'imageGallery': return { images: [] };
    case 'videoShowcase': return { url: '' };
    case 'awards': return { items: [] };
    case 'education': return { items: [] };
    case 'contact': return { title: 'Get in Touch' };
    case 'socialLinks': return { links: [] };
    case 'customText': return { content: 'Custom text...' };
    case 'cta': return { title: 'Let’s work together', buttonLabel: 'Contact' };
    case 'footer': return { text: '© 2026' };
    default: return {};
  }
}
