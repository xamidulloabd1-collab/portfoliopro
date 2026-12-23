'use client';
import { useEffect, useState } from 'react';
import { useParams } from 'next/navigation';
import { getPortfolioBySlug } from '@/lib/database/repository';
import { PortfolioRenderer } from '@/components/preview/PortfolioRenderer';
import type { Portfolio } from '@/types';

export default function PreviewPage() {
  const { slug, pageSlug } = useParams<{ slug: string; pageSlug: string }>();
  const [portfolio, setPortfolio] = useState<Portfolio | null | undefined>(undefined);

  useEffect(() => {
    getPortfolioBySlug(slug).then(p => setPortfolio(p ?? null));
  }, [slug]);

  if (portfolio === undefined) return <div className="p-8 text-paper">Loading...</div>;
  if (!portfolio) return <div className="p-8 text-paper">Portfolio not found: /{slug}</div>;

  const page = portfolio.pages.find(p => p.slug === pageSlug);
  if (!page) return <div className="p-8 text-paper">Page &quot;{pageSlug}&quot; not found.</div>;

  return <PortfolioRenderer portfolio={portfolio} page={page} />;
}
