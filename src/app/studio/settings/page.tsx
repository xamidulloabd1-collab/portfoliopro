'use client';
import { useLiveQuery } from 'dexie-react-hooks';
import { listPortfolios, savePortfolio } from '@/lib/database/repository';
import { db } from '@/lib/database/db';
import { Button } from '@/components/ui/Button';
import { toast } from 'sonner';
import { Download, Upload, Trash2 } from 'lucide-react';
import type { Portfolio } from '@/types';

export default function SettingsPage() {
  const portfolios = useLiveQuery(() => listPortfolios(), []) ?? [];

  async function exportJSON() {
    const data = await db.portfolios.toArray();
    const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `portfoliopro-export-${Date.now()}.json`;
    a.click();
    URL.revokeObjectURL(url);
    toast.success('Exported');
  }

  async function importJSON(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;
    try {
      const text = await file.text();
      const data = JSON.parse(text) as Portfolio[];
      if (!Array.isArray(data)) throw new Error('Invalid format');
      for (const p of data) await savePortfolio(p);
      toast.success(`Imported ${data.length} portfolio(s)`);
    } catch (err) {
      toast.error('Import failed: ' + (err as Error).message);
    }
    e.target.value = '';
  }

  async function exportVCard() {
    const p = portfolios[0];
    if (!p) return toast.error('No portfolio');
    const profile = p.profile;
    const vcard = `BEGIN:VCARD
VERSION:3.0
FN:${profile.name}
TITLE:${profile.title}
EMAIL:${profile.email}
${profile.phone ? `TEL:${profile.phone}` : ''}
${profile.website ? `URL:${profile.website}` : ''}
NOTE:${profile.bio}
END:VCARD`;
    const blob = new Blob([vcard], { type: 'text/vcard' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url; a.download = `${profile.name || 'contact'}.vcf`; a.click();
    URL.revokeObjectURL(url);
    toast.success('vCard exported');
  }

  async function clearAll() {
    if (!confirm('Delete ALL local data? This cannot be undone.')) return;
    await db.portfolios.clear();
    await db.media.clear();
    await db.history.clear();
    toast.success('All data cleared');
  }

  return (
    <div className="p-8 max-w-3xl">
      <header className="mb-10">
        <p className="text-xs font-mono text-warm uppercase tracking-widest mb-2">Studio / Settings</p>
        <h1 className="text-5xl font-display leading-none">Settings</h1>
      </header>

      <section className="mb-8">
        <h2 className="text-sm font-mono text-warm uppercase tracking-widest mb-4">Data Management</h2>
        <div className="grid gap-3">
          <div className="border border-graphite rounded-lg p-4 flex items-center justify-between">
            <div>
              <p className="font-medium">Export all portfolios (JSON)</p>
              <p className="text-xs text-warm">Download full database snapshot</p>
            </div>
            <Button variant="lime" onClick={exportJSON}><Download size={16} /> Export</Button>
          </div>
          <div className="border border-graphite rounded-lg p-4 flex items-center justify-between">
            <div>
              <p className="font-medium">Import portfolios (JSON)</p>
              <p className="text-xs text-warm">Merge from a previous export</p>
            </div>
            <label>
              <input type="file" accept=".json" onChange={importJSON} className="hidden" />
              <span className="inline-flex items-center gap-2 px-4 py-2 bg-lime text-ink rounded font-medium cursor-pointer text-sm">
                <Upload size={16} /> Import
              </span>
            </label>
          </div>
          <div className="border border-graphite rounded-lg p-4 flex items-center justify-between">
            <div>
              <p className="font-medium">Export vCard</p>
              <p className="text-xs text-warm">Download first portfolio's profile as .vcf</p>
            </div>
            <Button variant="secondary" onClick={exportVCard}><Download size={16} /> vCard</Button>
          </div>
          <div className="border border-red-900 rounded-lg p-4 flex items-center justify-between">
            <div>
              <p className="font-medium text-red-400">Clear all data</p>
              <p className="text-xs text-warm">Delete every portfolio, media, history</p>
            </div>
            <Button variant="danger" onClick={clearAll}><Trash2 size={16} /> Clear</Button>
          </div>
        </div>
      </section>

      <section>
        <h2 className="text-sm font-mono text-warm uppercase tracking-widest mb-4">About</h2>
        <p className="text-sm text-warm leading-relaxed">
          PortfolioPro v1.0.0 — Local-first creative portfolio studio. All data stored in IndexedDB (browser only). No backend, no cloud, no tracking.
        </p>
      </section>
    </div>
  );
}
