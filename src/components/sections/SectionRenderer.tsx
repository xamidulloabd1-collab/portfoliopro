'use client';
import type { SectionConfig, Portfolio, Project } from '@/types';

interface Props {
  section: SectionConfig;
  portfolio: Portfolio;
  editable?: boolean;
}

export function SectionRenderer({ section, portfolio, editable = false }: Props) {
  const { type, variant, props } = section;
  const theme = portfolio.theme;
  const profile = portfolio.profile;

  const wrap = (children: React.ReactNode, extra?: React.CSSProperties) => (
    <section
      data-section-id={section.id}
      className="px-6 md:px-12"
      style={{
        background: section.style?.background || theme.background,
        color: section.style?.color || theme.text,
        paddingTop: section.style?.paddingY ?? theme.sectionSpacing,
        paddingBottom: section.style?.paddingY ?? theme.sectionSpacing,
        ...extra,
      }}
    >
      <div style={{ maxWidth: theme.contentWidth, margin: '0 auto' }}>{children}</div>
    </section>
  );

  switch (type) {
    case 'hero':
      return wrap(
        <div style={{ textAlign: variant === 'centered' ? 'center' : 'left' }}>
          <h1 style={{
            fontFamily: theme.headingFont,
            fontSize: variant === 'fullscreen' ? 'clamp(3rem, 9vw, 8rem)' : 'clamp(2.5rem, 6vw, 5rem)',
            lineHeight: 1, letterSpacing: '-0.02em', marginBottom: '1.5rem',
          }}>
            {props.title || profile.name}
          </h1>
          {props.subtitle && (
            <p style={{ fontSize: 'clamp(1rem, 2vw, 1.5rem)', color: theme.mutedText, marginBottom: '2rem' }}>
              {props.subtitle}
            </p>
          )}
          {props.ctaLabel && (
            <a href={props.ctaHref || '#work'}
              style={{
                display: 'inline-block', padding: '0.875rem 2rem',
                background: theme.accent, color: theme.background,
                fontWeight: 600, borderRadius: theme.borderRadius, textDecoration: 'none',
              }}>
              {props.ctaLabel}
            </a>
          )}
        </div>
      );

    case 'about':
      return wrap(
        <div className="grid md:grid-cols-2 gap-12">
          <div>
            <p style={{ fontSize: '0.75rem', fontFamily: 'IBM Plex Mono', textTransform: 'uppercase', letterSpacing: '0.1em', color: theme.mutedText, marginBottom: '1rem' }}>
              About
            </p>
            <h2 style={{ fontFamily: theme.headingFont, fontSize: 'clamp(2rem, 4vw, 3rem)', lineHeight: 1.1 }}>
              {profile.name}
            </h2>
            <p style={{ color: theme.mutedText, marginTop: '0.5rem' }}>{profile.title}</p>
          </div>
          <div>
            <p style={{ fontSize: '1.125rem', lineHeight: theme.lineHeight, whiteSpace: 'pre-line' }}>
              {props.text || profile.bio || 'No bio yet.'}
            </p>
            {profile.location && <p style={{ marginTop: '1rem', color: theme.mutedText }}>{profile.location}</p>}
          </div>
        </div>
      );

    case 'featuredProjects': {
      const featured = portfolio.projects.filter(p => p.featured).slice(0, 4);
      return wrap(
        <>
          <h2 style={{ fontFamily: theme.headingFont, fontSize: 'clamp(2rem, 4vw, 3rem)', marginBottom: '3rem' }}>
            {props.title || 'Featured Work'}
          </h2>
          {featured.length === 0 ? (
            <p style={{ color: theme.mutedText }}>No featured projects yet.</p>
          ) : (
            <div className="grid md:grid-cols-2 gap-8">
              {featured.map(p => (
                <a key={p.id} href={`/preview/${portfolio.slug}/projects/${p.slug}`}
                  style={{ textDecoration: 'none', color: 'inherit' }}>
                  <div style={{ aspectRatio: '4/3', background: theme.surface, borderRadius: theme.borderRadius, marginBottom: '1rem', overflow: 'hidden' }}>
                    {p.coverImage && <img src={p.coverImage} alt={p.title} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />}
                  </div>
                  <h3 style={{ fontFamily: theme.headingFont, fontSize: '1.5rem', marginBottom: '0.5rem' }}>{p.title}</h3>
                  <p style={{ color: theme.mutedText, fontSize: '0.875rem' }}>{p.shortDescription}</p>
                </a>
              ))}
            </div>
          )}
        </>
      );
    }

    case 'projectGrid': {
      const cols = variant === 'masonry' ? 'md:grid-cols-3' : 'md:grid-cols-2';
      return wrap(
        <>
          <h2 style={{ fontFamily: theme.headingFont, fontSize: 'clamp(2rem, 4vw, 3rem)', marginBottom: '3rem' }}>
            {props.title || 'Projects'}
          </h2>
          {portfolio.projects.length === 0 ? (
            <p style={{ color: theme.mutedText }}>No projects yet.</p>
          ) : (
            <div className={`grid grid-cols-1 ${cols} gap-6`}>
              {portfolio.projects.map(p => (
                <a key={p.id} href={`/preview/${portfolio.slug}/projects/${p.slug}`}
                  style={{ textDecoration: 'none', color: 'inherit', display: 'block' }}>
                  <div style={{ aspectRatio: '16/10', background: theme.surface, borderRadius: theme.borderRadius, overflow: 'hidden', marginBottom: '1rem' }}>
                    {p.coverImage && <img src={p.coverImage} alt={p.title} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />}
                  </div>
                  <p style={{ fontSize: '0.75rem', fontFamily: 'IBM Plex Mono', color: theme.mutedText, marginBottom: '0.25rem' }}>{p.year} · {p.category}</p>
                  <h3 style={{ fontFamily: theme.headingFont, fontSize: '1.25rem' }}>{p.title}</h3>
                </a>
              ))}
            </div>
          )}
        </>
      );
    }

    case 'projectList':
      return wrap(
        <>
          <h2 style={{ fontFamily: theme.headingFont, fontSize: 'clamp(2rem, 4vw, 3rem)', marginBottom: '2rem' }}>{props.title}</h2>
          <div>
            {portfolio.projects.map((p, i) => (
              <a key={p.id} href={`/preview/${portfolio.slug}/projects/${p.slug}`}
                style={{
                  display: 'grid', gridTemplateColumns: '60px 1fr auto auto', gap: '1.5rem',
                  padding: '1.5rem 0', borderTop: `1px solid ${theme.border}`,
                  textDecoration: 'none', color: 'inherit', alignItems: 'center',
                }}>
                <span style={{ fontFamily: 'IBM Plex Mono', color: theme.mutedText, fontSize: '0.875rem' }}>
                  {String(i + 1).padStart(2, '0')}
                </span>
                <span style={{ fontFamily: theme.headingFont, fontSize: '1.5rem' }}>{p.title}</span>
                <span style={{ fontSize: '0.875rem', color: theme.mutedText }}>{p.category}</span>
                <span style={{ fontSize: '0.875rem', color: theme.mutedText }}>{p.year}</span>
              </a>
            ))}
          </div>
        </>
      );

    case 'skills':
      return wrap(
        <>
          <h2 style={{ fontFamily: theme.headingFont, fontSize: 'clamp(2rem, 4vw, 3rem)', marginBottom: '2rem' }}>{props.title || 'Skills'}</h2>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem' }}>
            {(profile.skills.length ? profile.skills : ['Skill 1', 'Skill 2', 'Skill 3']).map((s, i) => (
              <span key={i} style={{
                padding: '0.5rem 1rem', border: `1px solid ${theme.border}`,
                borderRadius: theme.borderRadius, fontSize: '0.875rem',
              }}>{s}</span>
            ))}
          </div>
        </>
      );

    case 'experience':
      return wrap(
        <>
          <h2 style={{ fontFamily: theme.headingFont, fontSize: 'clamp(2rem, 4vw, 3rem)', marginBottom: '3rem' }}>{props.title || 'Experience'}</h2>
          <div>
            {profile.experience.length === 0 ? (
              <p style={{ color: theme.mutedText }}>No experience yet.</p>
            ) : profile.experience.map((e, i) => (
              <div key={i} style={{ borderTop: `1px solid ${theme.border}`, padding: '2rem 0' }}>
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '2rem' }}>
                  <div>
                    <p style={{ fontFamily: 'IBM Plex Mono', color: theme.mutedText, fontSize: '0.75rem', marginBottom: '0.5rem' }}>{e.period}</p>
                    <h3 style={{ fontFamily: theme.headingFont, fontSize: '1.5rem' }}>{e.role}</h3>
                    <p style={{ color: theme.mutedText }}>{e.company}</p>
                  </div>
                  <p style={{ lineHeight: theme.lineHeight }}>{e.description}</p>
                </div>
              </div>
            ))}
          </div>
        </>
      );

    case 'contact':
      return wrap(
        <div style={{ textAlign: 'center' }}>
          <h2 style={{ fontFamily: theme.headingFont, fontSize: 'clamp(2rem, 4vw, 3rem)', marginBottom: '1.5rem' }}>{props.title || 'Get in Touch'}</h2>
          {profile.email && (
            <a href={`mailto:${profile.email}`}
              style={{ fontSize: 'clamp(1.5rem, 3vw, 2.5rem)', fontFamily: theme.headingFont, color: theme.accent, textDecoration: 'none' }}>
              {profile.email}
            </a>
          )}
          <div style={{ marginTop: '1.5rem', color: theme.mutedText }}>
            {profile.location && <p>{profile.location}</p>}
            {profile.phone && <p>{profile.phone}</p>}
          </div>
        </div>
      );

    case 'socialLinks':
      return wrap(
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '1rem', justifyContent: 'center' }}>
          {profile.social.map((s, i) => (
            <a key={i} href={s.url} target="_blank" rel="noopener noreferrer"
              style={{ padding: '0.5rem 1rem', border: `1px solid ${theme.border}`, borderRadius: theme.borderRadius, color: 'inherit', textDecoration: 'none' }}>
              {s.label}
            </a>
          ))}
        </div>
      );

    case 'customText':
      return wrap(<p style={{ fontSize: '1.125rem', lineHeight: theme.lineHeight, whiteSpace: 'pre-line' }}>{props.content}</p>);

    case 'cta':
      return wrap(
        <div style={{ textAlign: 'center', padding: '2rem 0' }}>
          <h2 style={{ fontFamily: theme.headingFont, fontSize: 'clamp(2.5rem, 6vw, 5rem)', lineHeight: 1, marginBottom: '2rem' }}>
            {props.title}
          </h2>
          {props.buttonLabel && (
            <a href={`/preview/${portfolio.slug}/contact`}
              style={{ display: 'inline-block', padding: '1rem 2.5rem', background: theme.accent, color: theme.background, fontWeight: 600, textDecoration: 'none', borderRadius: theme.borderRadius }}>
              {props.buttonLabel}
            </a>
          )}
        </div>
      );

    case 'footer':
      return (
        <footer style={{
          padding: '3rem 2rem', borderTop: `1px solid ${theme.border}`,
          textAlign: 'center', color: theme.mutedText, fontSize: '0.875rem',
          background: theme.background,
        }}>
          <p>{props.text || `© ${new Date().getFullYear()} ${profile.name}`}</p>
        </footer>
      );

    default:
      return wrap(
        <div style={{ padding: '2rem', border: `1px dashed ${theme.border}`, textAlign: 'center', color: theme.mutedText }}>
          <p style={{ fontFamily: 'IBM Plex Mono', fontSize: '0.75rem', textTransform: 'uppercase' }}>Section: {type}</p>
          <p style={{ marginTop: '0.5rem' }}>Renderable content coming soon.</p>
        </div>
      );
  }
}
