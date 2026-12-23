'use client';
import { useEditorStore } from '@/stores/editorStore';
import { Button } from '@/components/ui/Button';
import { Undo2, Redo2, Save, ExternalLink, Monitor, Tablet, Smartphone } from 'lucide-react';
import { cn } from '@/lib/utils';
import Link from 'next/link';
import { toast } from 'sonner';

export function EditorToolbar() {
  const { portfolio, device, setDevice, save, undo, redo, dirty, saving, history, historyIndex, lastSaved } = useEditorStore();

  if (!portfolio) return null;

  async function handleSave() {
    await save();
    toast.success('Saved');
  }

  return (
    <header className="h-14 border-b border-graphite bg-ink px-4 flex items-center justify-between">
      <div className="flex items-center gap-4">
        <Link href="/studio" className="font-display text-sm text-paper hover:text-lime">← Studio</Link>
        <span className="text-warm">/</span>
        <span className="font-mono text-sm text-paper">{portfolio.name}</span>
        {dirty && <span className="text-xs text-orange font-mono">● Unsaved</span>}
      </div>

      <div className="flex items-center gap-1 bg-graphite/50 rounded p-1">
        {([
          { d: 'desktop' as const, icon: Monitor },
          { d: 'tablet' as const, icon: Tablet },
          { d: 'mobile' as const, icon: Smartphone },
        ]).map(({ d, icon: Icon }) => (
          <button key={d} onClick={() => setDevice(d)}
            className={cn('p-1.5 rounded', device === d ? 'bg-lime text-ink' : 'text-paper hover:bg-graphite')}>
            <Icon size={16} />
          </button>
        ))}
      </div>

      <div className="flex items-center gap-2">
        <Button variant="ghost" size="sm" onClick={undo} disabled={historyIndex <= 0}>
          <Undo2 size={16} />
        </Button>
        <Button variant="ghost" size="sm" onClick={redo} disabled={historyIndex >= history.length - 1}>
          <Redo2 size={16} />
        </Button>
        <Button variant="lime" size="sm" onClick={handleSave} disabled={saving}>
          <Save size={16} /> {saving ? 'Saving...' : 'Save'}
        </Button>
        <Link href={`/preview/${portfolio.slug}`} target="_blank">
          <Button variant="secondary" size="sm">
            <ExternalLink size={16} /> Preview
          </Button>
        </Link>
      </div>
    </header>
  );
}
