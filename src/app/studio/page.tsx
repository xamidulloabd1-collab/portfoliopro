'use client';
import { useLiveQuery } from 'dexie-react-hooks';
import { listPortfolios } from '@/lib/database/repository';
import Link from 'next/link';
import { Button } from '@/components/ui/Button';
import { formatDate } from '@/lib/utils';
import { Plus, ExternalLink, Pencil } from 'lucide-react';

export default function StudioHome() {
  const portfolios = useLiveQuery(() => listPortfolios(), []) ?? [];

  return (
    <div className="p-8">
      <header className="flex items-end justify-between mb-10">
        <div>
          <p className="text-xs font-mono text-warm uppercase tracking-widest mb-2">Studio / Home</p>
          <h1 className="text-5xl font-display leading-none">Your Portfolios</h1>
          <p className="text-warm mt-3 text-sm">{portfolios.length} portfolio{portfolios.length === 1 ? '' : 's'} in local storage.</p>
        </div>
        <Link href="/studio/templates">
          <Button variant="lime" size="lg">
            <Plus size={18} /> New Portfolio
          </Button>
        </Link>
      </header>

      {portfolios.length === 0 ? (
        <div className="border border-dashed border-graphite rounded-lg p-16 text-center">
          <p className="font-display text-2xl mb-2">No portfolios yet</p>
          <p className="text-warm mb-6">Start by choosing a template.</p>
          <Link href="/studio/templates">
            <Button variant="lime">Browse Templates</Button>
          </Link>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {portfolios.map(p => (
            <div key={p.id} className="border border-graphite rounded-lg p-5 hover:border-lime transition-colors bg-graphite/20">
              <div className="flex items-start justify-between mb-3">
                <div>
                  <h3 className="font-display text-xl">{p.name}</h3>
                  <p className="text-xs font-mono text-warm">/{p.slug}</p>
                </div>
                <span className="text-xs px-2 py-1 bg-lime text-ink rounded font-mono">{p.profession}</span>
              </div>
              <p className="text-sm text-warm mb-4 line-clamp-2">{p.profile.bio || 'No bio yet.'}</p>
              <div className="flex gap-2 mb-3">
                <Link href={`/studio/editor?p=${p.id}`} className="flex-1">
                  <Button size="sm" variant="primary" className="w-full">
                    <Pencil size={14} /> Edit
                  </Button>
                </Link>
                <Link href={`/preview/${p.slug}`} target="_blank" className="flex-1">
                  <Button size="sm" variant="secondary" className="w-full">
                    <ExternalLink size={14} /> Preview
                  </Button>
                </Link>
              </div>
              <p className="text-xs text-warm font-mono">Updated {formatDate(p.updatedAt)}</p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
