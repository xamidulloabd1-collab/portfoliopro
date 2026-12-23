'use client';
import { useEffect, useState } from 'react';
import { useParams } from 'next/navigation';
import { getPortfolioBySlug } from '@/lib/database/repository';
import { PortfolioRenderer } from '@/components/preview/PortfolioRenderer';
import type { Portfolio } from '@/types';

export default function PreviewHome() {
  const { slug } = useParams<{ slug: string }>();
  const [portfolio, setPortfolio] = useState<Portfolio | null | undefined>(undefined);

  useEffect(() => {
    getPortfolioBySlug(slug).then(p => setPortfolio(p ?? null));
  }, [slug]);

  if (portfolio === undefined) return <div className="p-8">Loading...</div>;
  if (!portfolio) return <div className="p-8">Portfolio not found: /{slug}</div>;

  const home = portfolio.pages.find(p => p.isHomepage) || portfolio.pages[0];
  if (!home) return <div className="p-8">No pages.</div>;

  return <PortfolioRenderer portfolio={portfolio} page={home} />;
}
