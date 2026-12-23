'use client';
import { SectionRenderer } from '@/components/sections/SectionRenderer';
import type { Portfolio, PortfolioPage } from '@/types';
import Link from 'next/link';

export function PortfolioRenderer({ portfolio, page }: { portfolio: Portfolio; page: PortfolioPage }) {
  const theme = portfolio.theme;

  return (
    <div style={{ background: theme.background, color: theme.text, fontFamily: theme.bodyFont, minHeight: '100vh' }}>
      <nav style={{
        position: 'sticky', top: 0, zIndex: 10,
        background: theme.background + 'dd', backdropFilter: 'blur(8px)',
        borderBottom: `1px solid ${theme.border}`,
        padding: '1rem 2rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center',
      }}>
        <Link href={`/preview/${portfolio.slug}`} style={{ color: theme.text, textDecoration: 'none', fontFamily: theme.headingFont, fontSize: '1.25rem' }}>
          {portfolio.name}
        </Link>
        <div style={{ display: 'flex', gap: '1.5rem' }}>
          {portfolio.pages.filter(p => p.showInNav).map(p => (
            <Link key={p.id} href={p.isHomepage ? `/preview/${portfolio.slug}` : `/preview/${portfolio.slug}/${p.slug}`}
              style={{ color: theme.mutedText, textDecoration: 'none', fontSize: '0.875rem' }}>
              {p.title}
            </Link>
          ))}
        </div>
      </nav>
      <main>
        {page.sections.filter(s => !s.hidden).map(s => (
          <SectionRenderer key={s.id} section={s} portfolio={portfolio} />
        ))}
      </main>
    </div>
  );
}
