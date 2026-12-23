import { z } from 'zod';

export const ProfileSchema = z.object({
  name: z.string().min(1, 'Ism kiritilishi shart'),
  title: z.string(),
  avatar: z.string().optional(),
  bio: z.string(),
  location: z.string(),
  email: z.string().email().or(z.literal('')),
  phone: z.string().optional(),
  website: z.string().url().or(z.literal('')).optional(),
  social: z.array(z.object({ label: z.string(), url: z.string() })),
  skills: z.array(z.string()),
  services: z.array(z.string()),
  experience: z.array(z.object({
    role: z.string(), company: z.string(), period: z.string(), description: z.string().optional(),
  })),
  education: z.array(z.object({
    degree: z.string(), institution: z.string(), period: z.string(),
  })),
});

export const ProjectSchema = z.object({
  title: z.string().min(1),
  slug: z.string().regex(/^[a-z0-9-]+$/, 'Slug faqat kichik harf, raqam va chiziq'),
  shortDescription: z.string(),
  fullDescription: z.string(),
  category: z.string(),
  role: z.string(),
  client: z.string().optional(),
  year: z.string(),
  duration: z.string().optional(),
  coverImage: z.string().optional(),
  gallery: z.array(z.string()),
  externalUrl: z.string().url().or(z.literal('')).optional(),
  technologies: z.array(z.string()),
  skills: z.array(z.string()),
  status: z.enum(['draft', 'published', 'archived']),
  featured: z.boolean(),
});

export const SectionConfigSchema = z.object({
  id: z.string(),
  type: z.string(),
  variant: z.string(),
  hidden: z.boolean().optional(),
  props: z.record(z.string(), z.any()),
  style: z.record(z.string(), z.any()).optional(),
});

export const PortfolioPageSchema = z.object({
  id: z.string(),
  title: z.string(),
  slug: z.string().regex(/^[a-z0-9-]+$/),
  isHomepage: z.boolean(),
  showInNav: z.boolean(),
  seo: z.object({
    title: z.string().optional(),
    description: z.string().optional(),
    image: z.string().optional(),
  }).optional(),
  sections: z.array(SectionConfigSchema),
});
