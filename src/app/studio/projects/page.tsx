'use client';
import { useLiveQuery } from 'dexie-react-hooks';
import { listPortfolios, savePortfolio } from '@/lib/database/repository';
import { useState } from 'react';
import { Button } from '@/components/ui/Button';
import { Modal } from '@/components/ui/Modal';
import { Input, Textarea } from '@/components/ui/Input';
import { nanoid } from 'nanoid';
import type { Project } from '@/types';
import { toast } from 'sonner';
import { slugify } from '@/lib/utils';

export default function ProjectsPage() {
  const portfolios = useLiveQuery(() => listPortfolios(), []) ?? [];
  const [portfolioId, setPortfolioId] = useState(portfolios[0]?.id || '');
  const portfolio = portfolios.find(p => p.id === portfolioId) || portfolios[0];
  const [creating, setCreating] = useState(false);
  const [form, setForm] = useState({ title: '', description: '', category: 'Web', year: String(new Date().getFullYear()) });

  async function createProject() {
    if (!portfolio || !form.title.trim()) return;
    const now = Date.now();
    const project: Project = {
      id: nanoid(), title: form.title, slug: slugify(form.title),
      shortDescription: form.description, fullDescription: '',
      category: form.category, role: '', year: form.year,
      gallery: [], technologies: [], skills: [],
      status: 'draft', featured: false, caseStudySections: [],
      createdAt: now, updatedAt: now,
    };
    const updated = { ...portfolio, projects: [...portfolio.projects, project], updatedAt: now };
    await savePortfolio(updated);
    toast.success('Project created');
    setCreating(false);
    setForm({ title: '', description: '', category: 'Web', year: String(new Date().getFullYear()) });
  }

  async function deleteProject(id: string) {
    if (!portfolio) return;
    if (!confirm('Delete this project?')) return;
    const updated = { ...portfolio, projects: portfolio.projects.filter(p => p.id !== id), updatedAt: Date.now() };
    await savePortfolio(updated);
    toast.success('Project deleted');
  }

  if (portfolios.length === 0) {
    return <div className="p-8"><p className="text-warm">Create a portfolio first from Templates.</p></div>;
  }

  return (
    <div className="p-8">
      <header className="mb-8 flex items-end justify-between">
        <div>
          <p className="text-xs font-mono text-warm uppercase tracking-widest mb-2">Studio / Projects</p>
          <h1 className="text-5xl font-display leading-none">Projects</h1>
        </div>
        <Button variant="lime" onClick={() => setCreating(true)}>+ New Project</Button>
      </header>

      <div className="mb-6">
        <label className="text-xs text-warm block mb-1">Portfolio</label>
        <select value={portfolioId || portfolio?.id || ''} onChange={e => setPortfolioId(e.target.value)}
          className="bg-graphite/40 border border-graphite rounded px-3 py-2 text-paper text-sm">
          {portfolios.map(p => <option key={p.id} value={p.id}>{p.name}</option>)}
        </select>
      </div>

      {portfolio && (
        <div className="grid gap-3">
          {portfolio.projects.length === 0 ? (
            <div className="border border-dashed border-graphite rounded-lg p-12 text-center">
              <p className="text-warm">No projects yet.</p>
            </div>
          ) : portfolio.projects.map(proj => (
            <div key={proj.id} className="border border-graphite rounded-lg p-4 flex items-center justify-between hover:border-lime transition">
              <div>
                <h3 className="font-display text-lg">{proj.title}</h3>
                <p className="text-xs text-warm font-mono">{proj.category} · {proj.year} · {proj.status}</p>
              </div>
              <div className="flex gap-2">
                <Button size="sm" variant="secondary" onClick={() => { /* TODO: edit modal */ toast.info('Edit project coming soon'); }}>Edit</Button>
                <Button size="sm" variant="danger" onClick={() => deleteProject(proj.id)}>Delete</Button>
              </div>
            </div>
          ))}
        </div>
      )}

      <Modal open={creating} onOpenChange={setCreating} title="New Project">
        <div className="space-y-3">
          <div>
            <label className="text-xs text-warm block mb-1">Title</label>
            <Input value={form.title} onChange={e => setForm({ ...form, title: e.target.value })} placeholder="Project title" />
          </div>
          <div>
            <label className="text-xs text-warm block mb-1">Short Description</label>
            <Textarea value={form.description} onChange={e => setForm({ ...form, description: e.target.value })} placeholder="Brief description" />
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="text-xs text-warm block mb-1">Category</label>
              <Input value={form.category} onChange={e => setForm({ ...form, category: e.target.value })} />
            </div>
            <div>
              <label className="text-xs text-warm block mb-1">Year</label>
              <Input value={form.year} onChange={e => setForm({ ...form, year: e.target.value })} />
            </div>
          </div>
          <div className="flex gap-2 justify-end pt-2">
            <Button variant="ghost" onClick={() => setCreating(false)}>Cancel</Button>
            <Button variant="lime" onClick={createProject} disabled={!form.title.trim()}>Create</Button>
          </div>
        </div>
      </Modal>
    </div>
  );
}
