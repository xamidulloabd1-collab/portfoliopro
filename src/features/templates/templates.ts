import type { Template, PortfolioPage } from '@/types';
import { nanoid } from 'nanoid';
import { DEFAULT_THEME, DARK_THEME, EDITORIAL_THEME, BRUTALIST_THEME } from '@/constants';

const mkPage = (title: string, slug: string, isHome: boolean, sections: any[]): PortfolioPage => ({
  id: nanoid(), title, slug, isHomepage: isHome, showInNav: true, sections,
});

const hero = (variant: string, props: any) => ({ id: nanoid(), type: 'hero' as const, variant, props });
const about = () => ({ id: nanoid(), type: 'about' as const, variant: 'split', props: {} });
const featured = (variant: string) => ({ id: nanoid(), type: 'featuredProjects' as const, variant, props: {} });
const grid = (variant: string) => ({ id: nanoid(), type: 'projectGrid' as const, variant, props: {} });
const contact = () => ({ id: nanoid(), type: 'contact' as const, variant: 'simple', props: {} });
const footer = () => ({ id: nanoid(), type: 'footer' as const, variant: 'minimal', props: {} });
const skills = () => ({ id: nanoid(), type: 'skills' as const, variant: 'chips', props: {} });
const exp = () => ({ id: nanoid(), type: 'experience' as const, variant: 'timeline', props: {} });

const buildHome = (variant: string) => [
  mkPage('Home', 'home', true, [
    hero(variant, { title: 'CREATIVE DEVELOPER FROM YOUR CITY', subtitle: 'Coding since 2014.' }),
    featured('editorial'), about(), contact(), footer(),
  ]),
  mkPage('Projects', 'projects', false, [grid('masonry'), footer()]),
  mkPage('About', 'about', false, [about(), skills(), exp(), footer()]),
  mkPage('Contact', 'contact', false, [contact(), footer()]),
];

export const TEMPLATES: Template[] = [
  { id: 'void', name: 'VOID', category: 'Developer', direction: 'Brutalist', description: 'Qora brutalist developer portfolio.', theme: DARK_THEME, pageFactory: () => buildHome('fullscreen') },
  { id: 'paper', name: 'PAPER', category: 'Designer', direction: 'Editorial', description: 'Issiq editorial dizayner portfolio.', theme: EDITORIAL_THEME, pageFactory: () => buildHome('centered') },
  { id: 'grid', name: 'GRID', category: 'Minimal', direction: 'Minimal', description: 'Swiss grid tizimi.', theme: DEFAULT_THEME, pageFactory: () => buildHome('split') },
  { id: 'frame', name: 'FRAME', category: 'Photographer', direction: 'Visual', description: 'Fotografiya birinchi o‘rinda.', theme: DARK_THEME, pageFactory: () => [
      mkPage('Home', 'home', true, [hero('fullscreen', { title: 'LIGHT & SPACE', subtitle: 'Photography portfolio' }), grid('masonry'), contact(), footer()]),
    ] },
  { id: 'form', name: 'FORM', category: 'Architect', direction: 'Minimal', description: 'Arxitektura uchun.', theme: DEFAULT_THEME, pageFactory: () => buildHome('asymmetric') },
  { id: 'offset', name: 'OFFSET', category: 'Creative', direction: 'Experimental', description: 'Asimmetrik kreativ.', theme: BRUTALIST_THEME, pageFactory: () => buildHome('asymmetric') },
  { id: 'signal', name: 'SIGNAL', category: 'Developer', direction: 'Technical', description: 'Zamonaviy texnologiya portfolio.', theme: DARK_THEME, pageFactory: () => buildHome('split') },
  { id: 'atelier', name: 'ATELIER', category: 'Agency', direction: 'Editorial', description: 'Hashamatli kreativ studiya.', theme: EDITORIAL_THEME, pageFactory: () => buildHome('fullscreen') },
  { id: 'monograph', name: 'MONOGRAPH', category: 'Designer', direction: 'Editorial', description: 'Tipografiyaga asoslangan.', theme: EDITORIAL_THEME, pageFactory: () => buildHome('minimal') },
  { id: 'motion', name: 'MOTION', category: 'Videographer', direction: 'Creative', description: 'Animatsiya va video.', theme: DARK_THEME, pageFactory: () => buildHome('centered') },
  { id: 'index', name: 'INDEX', category: 'Minimal', direction: 'Minimal', description: 'Loyihalar arxivi.', theme: DEFAULT_THEME, pageFactory: () => buildHome('minimal') },
  { id: 'canvas', name: 'CANVAS', category: 'Illustrator', direction: 'Visual', description: 'Vizual san’at.', theme: BRUTALIST_THEME, pageFactory: () => buildHome('centered') },
  { id: 'studio', name: 'STUDIO', category: 'Creative Agency', direction: 'Corporate', description: 'Agentlik sayti.', theme: DEFAULT_THEME, pageFactory: () => buildHome('fullscreen') },
  { id: 'profile', name: 'PROFILE', category: 'Freelancer', direction: 'Corporate', description: 'Toza professional.', theme: DEFAULT_THEME, pageFactory: () => buildHome('split') },
  { id: 'chrome', name: 'CHROME', category: '3D Artist', direction: 'Experimental', description: 'Raqamli san’atkor.', theme: DARK_THEME, pageFactory: () => buildHome('asymmetric') },
  { id: 'fieldnotes', name: 'FIELDNOTES', category: 'Editorial', direction: 'Editorial', description: 'Hikoya qiluvchi portfolio.', theme: EDITORIAL_THEME, pageFactory: () => buildHome('minimal') },
  { id: 'structure', name: 'STRUCTURE', category: 'Architect', direction: 'Technical', description: 'Arxitektura tuzilmasi.', theme: DEFAULT_THEME, pageFactory: () => buildHome('split') },
  { id: 'contrast', name: 'CONTRAST', category: 'Creative', direction: 'Brutalist', description: 'Yuqori kontrast.', theme: BRUTALIST_THEME, pageFactory: () => buildHome('fullscreen') },
];

export const DESIGN_PRESETS = [
  { id: 'light', name: 'Light Minimal', theme: DEFAULT_THEME },
  { id: 'dark', name: 'Dark Brutalist', theme: DARK_THEME },
  { id: 'editorial', name: 'Editorial Paper', theme: EDITORIAL_THEME },
  { id: 'brutal', name: 'Brutalist Contrast', theme: BRUTALIST_THEME },
];
