'use client';
import { SECTION_LIBRARY } from '@/constants';
import { useEditorStore } from '@/stores/editorStore';
import * as Icons from 'lucide-react';

export function SectionLibrary() {
  const addSection = useEditorStore(s => s.addSection);

  return (
    <aside className="w-64 border-r border-graphite bg-ink p-4 overflow-y-auto">
      <h3 className="text-xs font-mono text-warm uppercase tracking-widest mb-4">Add Section</h3>
      <div className="space-y-1">
        {SECTION_LIBRARY.map(item => {
          const Icon = (Icons as any)[item.icon] || Icons.Box;
          return (
            <button key={item.type} onClick={() => addSection(item.type)}
              className="w-full flex items-center gap-3 px-3 py-2 rounded hover:bg-graphite text-left text-sm text-paper transition-colors group">
              <Icon size={16} className="text-warm group-hover:text-lime" />
              <div className="flex-1 min-w-0">
                <p className="font-medium">{item.label}</p>
              </div>
            </button>
          );
        })}
      </div>
    </aside>
  );
}
