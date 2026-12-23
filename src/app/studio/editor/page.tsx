'use client';
import { Suspense, useEffect } from 'react';
import { useSearchParams, useRouter } from 'next/navigation';
import { getPortfolio } from '@/lib/database/repository';
import { useEditorStore } from '@/stores/editorStore';
import { EditorToolbar } from '@/components/editor/EditorToolbar';
import { SectionLibrary } from '@/components/editor/SectionLibrary';
import { Canvas } from '@/components/canvas/Canvas';
import { Inspector } from '@/components/inspector/Inspector';
import { toast } from 'sonner';

function EditorContent() {
  const params = useSearchParams();
  const router = useRouter();
  const id = params.get('p');
  const { load, portfolio, currentPageId, setCurrentPage } = useEditorStore();

  useEffect(() => {
    if (!id) { router.replace('/studio'); return; }
    getPortfolio(id).then(p => {
      if (!p) { toast.error('Portfolio not found'); router.replace('/studio'); return; }
      load(p);
    });
  }, [id, router, load]);

  if (!portfolio) return <div className="p-8 text-warm font-mono text-sm">Loading editor...</div>;

  return (
    <div className="h-screen flex flex-col">
      <EditorToolbar />
      <div className="border-b border-graphite bg-ink px-4 py-2 flex gap-1 overflow-x-auto">
        {portfolio.pages.map(p => (
          <button key={p.id} onClick={() => setCurrentPage(p.id)}
            className={`px-3 py-1 text-xs font-mono rounded ${currentPageId === p.id ? 'bg-lime text-ink' : 'text-warm hover:bg-graphite'}`}>
            {p.title}
          </button>
        ))}
      </div>
      <div className="flex-1 flex overflow-hidden">
        <SectionLibrary />
        <div className="flex-1 overflow-auto">
          <Canvas />
        </div>
        <Inspector />
      </div>
    </div>
  );
}

export default function EditorPage() {
  return (
    <Suspense fallback={<div className="p-8 text-warm font-mono text-sm">Loading...</div>}>
      <EditorContent />
    </Suspense>
  );
}
