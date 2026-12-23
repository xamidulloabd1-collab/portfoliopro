'use client';
import { useEffect, useState } from 'react';
import { useParams } from 'next/navigation';
import { getPortfolioBySlug } from '@/lib/database/repository';
import { PortfolioRenderer } from '@/components/preview/PortfolioRenderer';
import type { Portfolio } from '@/types';

export default function ContactPage() {
  const { slug } = useParams<{ slug: string }>();
  const [portfolio, setPortfolio] = useState<Portfolio | null | undefined>(undefined);

  useEffect(() => {
    getPortfolioBySlug(slug).then(p => setPortfolio(p ?? null));
  }, [slug]);

  if (portfolio === undefined) return <div className="p-8 text-paper">Loading...</div>;
  if (!portfolio) return <div className="p-8 text-paper">Portfolio not found.</div>;

  const page = portfolio.pages.find(p => p.slug === 'contact') || portfolio.pages[0];
  if (!page) return <div className="p-8 text-paper">No pages.</div>;

  return <PortfolioRenderer portfolio={portfolio} page={page} />;
}
