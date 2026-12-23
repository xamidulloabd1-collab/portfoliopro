'use client';
import { useEffect, useState } from 'react';
import { useParams } from 'next/navigation';
import { getPortfolioBySlug } from '@/lib/database/repository';
import Link from 'next/link';
import type { Portfolio } from '@/types';

export default function ProjectDetail() {
  const { slug, projectSlug } = useParams<{ slug: string; projectSlug: string }>();
  const [portfolio, setPortfolio] = useState<Portfolio | null | undefined>(undefined);

  useEffect(() => {
    getPortfolioBySlug(slug).then(p => setPortfolio(p ?? null));
  }, [slug]);

  if (portfolio === undefined) return <div className="p-8">Loading...</div>;
  if (!portfolio) return <div className="p-8">Portfolio not found.</div>;

  const project = portfolio.projects.find(p => p.slug === projectSlug);
  if (!project) return <div className="p-8">Project not found.</div>;

  const theme = portfolio.theme;

  return (
    <div style={{ background: theme.background, color: theme.text, fontFamily: theme.bodyFont, minHeight: '100vh' }}>
      <div style={{ maxWidth: theme.contentWidth, margin: '0 auto', padding: '4rem 2rem' }}>
        <Link href={`/preview/${portfolio.slug}`} style={{ color: theme.mutedText, textDecoration: 'none', fontSize: '0.875rem' }}>
          ← Back to {portfolio.name}
        </Link>
        <p style={{ marginTop: '3rem', fontFamily: 'IBM Plex Mono', fontSize: '0.75rem', textTransform: 'uppercase', letterSpacing: '0.1em', color: theme.mutedText }}>
          {project.category} · {project.year}
        </p>
        <h1 style={{ fontFamily: theme.headingFont, fontSize: 'clamp(2.5rem, 6vw, 5rem)', lineHeight: 1, marginTop: '1rem', marginBottom: '2rem' }}>
          {project.title}
        </h1>
        {project.coverImage && (
          <div style={{ aspectRatio: '16/9', background: theme.surface, borderRadius: theme.borderRadius, overflow: 'hidden', marginBottom: '3rem' }}>
            <img src={project.coverImage} alt={project.title} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
          </div>
        )}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: '3rem', marginBottom: '3rem' }}>
          <div>
            <p style={{ fontFamily: 'IBM Plex Mono', fontSize: '0.75rem', color: theme.mutedText, textTransform: 'uppercase', marginBottom: '0.5rem' }}>Role</p>
            <p>{project.role || '—'}</p>
          </div>
          <div>
            <p style={{ fontFamily: 'IBM Plex Mono', fontSize: '0.75rem', color: theme.mutedText, textTransform: 'uppercase', marginBottom: '0.5rem' }}>Client</p>
            <p>{project.client || '—'}</p>
          </div>
          <div>
            <p style={{ fontFamily: 'IBM Plex Mono', fontSize: '0.75rem', color: theme.mutedText, textTransform: 'uppercase', marginBottom: '0.5rem' }}>Duration</p>
            <p>{project.duration || '—'}</p>
          </div>
        </div>
        <div style={{ fontSize: '1.125rem', lineHeight: theme.lineHeight, whiteSpace: 'pre-line' }}>
          {project.fullDescription || project.shortDescription}
        </div>
        {project.caseStudySections.length > 0 && (
          <div style={{ marginTop: '4rem' }}>
            {project.caseStudySections.map(s => (
              <div key={s.id} style={{ paddingTop: '3rem', borderTop: `1px solid ${theme.border}`, marginTop: '3rem' }}>
                <h2 style={{ fontFamily: theme.headingFont, fontSize: '2rem', marginBottom: '1.5rem' }}>{s.title}</h2>
                <p style={{ lineHeight: theme.lineHeight, whiteSpace: 'pre-line' }}>{s.content}</p>
              </div>
            ))}
          </div>
        )}
        {project.gallery.length > 0 && (
          <div style={{ marginTop: '4rem' }}>
            <h2 style={{ fontFamily: theme.headingFont, fontSize: '2rem', marginBottom: '2rem' }}>Gallery</h2>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '1.5rem' }}>
              {project.gallery.map((g, i) => (
                <div key={i} style={{ aspectRatio: '4/3', overflow: 'hidden', borderRadius: theme.borderRadius, background: theme.surface }}>
                  <img src={g} alt="" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                </div>
              ))}
            </div>
          </div>
        )}
        {project.technologies.length > 0 && (
          <div style={{ marginTop: '3rem' }}>
            <p style={{ fontFamily: 'IBM Plex Mono', fontSize: '0.75rem', color: theme.mutedText, textTransform: 'uppercase', marginBottom: '1rem' }}>Technologies</p>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem' }}>
              {project.technologies.map((t, i) => (
                <span key={i} style={{ padding: '0.5rem 1rem', border: `1px solid ${theme.border}`, borderRadius: theme.borderRadius, fontSize: '0.875rem' }}>{t}</span>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
