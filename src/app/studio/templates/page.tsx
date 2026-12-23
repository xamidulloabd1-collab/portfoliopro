'use client';
import { TEMPLATES } from '@/features/templates/templates';
import { createPortfolio } from '@/lib/database/repository';
import { useRouter } from 'next/navigation';
import { Button } from '@/components/ui/Button';
import { toast } from 'sonner';
import { useState } from 'react';
import { Modal } from '@/components/ui/Modal';
import { Input, Textarea } from '@/components/ui/Input';

export default function TemplatesPage() {
  const router = useRouter();
  const [selected, setSelected] = useState<string | null>(null);
  const [name, setName] = useState('');
  const [slug, setSlug] = useState('');

  const tpl = TEMPLATES.find(t => t.id === selected);

  async function create() {
    if (!tpl || !name.trim()) return;
    const p = await createPortfolio({
      name: name.trim(),
      slug: (slug || name.toLowerCase().replace(/\s+/g, '-')).trim(),
      templateId: tpl.id,
      profession: tpl.category,
      direction: tpl.direction,
      theme: tpl.theme,
      pages: tpl.pageFactory(),
    });
    toast.success('Portfolio created!');
    router.push(`/studio/editor?p=${p.id}`);
  }

  return (
    <div className="p-8">
      <header className="mb-10">
        <p className="text-xs font-mono text-warm uppercase tracking-widest mb-2">Studio / Templates</p>
        <h1 className="text-5xl font-display leading-none">18 Templates</h1>
        <p className="text-warm mt-3 text-sm">Har biri alohida tuzilma va uslubga ega.</p>
      </header>

      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
        {TEMPLATES.map(t => (
          <button key={t.id} onClick={() => { setSelected(t.id); setName(t.name); setSlug(t.id); }}
            className="text-left border border-graphite rounded-lg p-5 hover:border-lime transition-all group"
            style={{ background: t.theme.background, color: t.theme.text }}>
            <div className="flex items-center justify-between mb-3">
              <span className="text-xs font-mono opacity-60">{t.category}</span>
              <span className="text-xs opacity-60">{t.direction}</span>
            </div>
            <h3 className="font-display text-2xl leading-none mb-2" style={{ fontFamily: t.theme.headingFont }}>{t.name}</h3>
            <p className="text-xs opacity-70 line-clamp-2 mb-4">{t.description}</p>
            <div className="flex gap-1">
              <div className="w-4 h-4 rounded-sm" style={{ background: t.theme.accent }} />
              <div className="w-4 h-4 rounded-sm" style={{ background: t.theme.primary }} />
              <div className="w-4 h-4 rounded-sm" style={{ background: t.theme.surface }} />
            </div>
          </button>
        ))}
      </div>

      <Modal open={!!selected} onOpenChange={(o) => !o && setSelected(null)} title={`Create with ${tpl?.name}`}>
        <div className="space-y-4">
          <div>
            <label className="text-xs font-mono text-warm uppercase">Portfolio Name</label>
            <Input value={name} onChange={e => setName(e.target.value)} placeholder="My Portfolio" />
          </div>
          <div>
            <label className="text-xs font-mono text-warm uppercase">URL Slug</label>
            <Input value={slug} onChange={e => setSlug(e.target.value.toLowerCase().replace(/[^a-z0-9-]/g, '-'))} placeholder="my-portfolio" />
            <p className="text-xs text-warm mt-1 font-mono">/preview/{slug || 'slug'}</p>
          </div>
          <div className="flex gap-2 justify-end pt-2">
            <Button variant="ghost" onClick={() => setSelected(null)}>Cancel</Button>
            <Button variant="lime" onClick={create} disabled={!name.trim()}>Create Portfolio</Button>
          </div>
        </div>
      </Modal>
    </div>
  );
}
