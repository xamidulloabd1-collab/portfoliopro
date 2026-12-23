import { db } from './db';
import type { Portfolio, MediaAsset } from '@/types';
import { nanoid } from 'nanoid';

export async function listPortfolios(): Promise<Portfolio[]> {
  return db.portfolios.orderBy('updatedAt').reverse().toArray();
}

export async function getPortfolio(id: string) {
  return db.portfolios.get(id);
}

export async function getPortfolioBySlug(slug: string) {
  return db.portfolios.where('slug').equals(slug).first();
}

export async function savePortfolio(p: Portfolio) {
  p.updatedAt = Date.now();
  await db.portfolios.put(p);
  return p;
}

export async function createPortfolio(partial: Partial<Portfolio>): Promise<Portfolio> {
  const now = Date.now();
  const p: Portfolio = {
    id: nanoid(),
    slug: partial.slug || `portfolio-${nanoid(6)}`,
    name: partial.name || 'Untitled Portfolio',
    profession: partial.profession || 'Developer',
    direction: partial.direction || 'Minimal',
    templateId: partial.templateId,
    pages: partial.pages || [],
    theme: partial.theme!,
    navigation: partial.navigation || [],
    projects: partial.projects || [],
    profile: partial.profile || {
      name: 'Your Name', title: '', bio: '', location: '', email: '',
      social: [], skills: [], services: [], experience: [], education: [],
    },
    seo: partial.seo || { title: partial.name || 'Portfolio', description: '' },
    createdAt: now,
    updatedAt: now,
  };
  await db.portfolios.put(p);
  return p;
}

export async function deletePortfolio(id: string) {
  await db.portfolios.delete(id);
}

export async function duplicatePortfolio(id: string) {
  const p = await db.portfolios.get(id);
  if (!p) return null;
  const copy: Portfolio = {
    ...structuredClone(p),
    id: nanoid(),
    slug: `${p.slug}-copy-${nanoid(4)}`,
    name: `${p.name} (Copy)`,
    createdAt: Date.now(),
    updatedAt: Date.now(),
  };
  await db.portfolios.put(copy);
  return copy;
}

export async function listMedia(): Promise<MediaAsset[]> {
  return db.media.orderBy('createdAt').reverse().toArray();
}

export async function addMedia(asset: Omit<MediaAsset, 'id' | 'createdAt'>): Promise<MediaAsset> {
  const item: MediaAsset = { ...asset, id: nanoid(), createdAt: Date.now() };
  await db.media.put(item);
  return item;
}

export async function deleteMedia(id: string) {
  await db.media.delete(id);
}

export async function pushHistory(entry: { portfolioId: string; snapshot: Portfolio; label: string }) {
  const items = await db.history.where('portfolioId').equals(entry.portfolioId).toArray();
  if (items.length > 50) {
    const oldest = items.sort((a, b) => a.timestamp - b.timestamp).slice(0, items.length - 50);
    await db.history.bulkDelete(oldest.map(o => o.id));
  }
  await db.history.put({
    id: nanoid(),
    portfolioId: entry.portfolioId,
    snapshot: entry.snapshot,
    label: entry.label,
    timestamp: Date.now(),
  });
}
