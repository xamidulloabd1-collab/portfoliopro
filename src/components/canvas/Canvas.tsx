'use client';
import { useEditorStore } from '@/stores/editorStore';
import { SectionRenderer } from '@/components/sections/SectionRenderer';
import { cn } from '@/lib/utils';
import { ArrowUp, ArrowDown, Copy, Trash2, EyeOff } from 'lucide-react';
import {
  DndContext, closestCenter, PointerSensor, useSensor, useSensors,
  DragEndEvent,
} from '@dnd-kit/core';
import {
  SortableContext, verticalListSortingStrategy, useSortable, arrayMove,
} from '@dnd-kit/sortable';
import { CSS } from '@dnd-kit/utilities';

function SortableSection({ id, children }: { id: string; children: React.ReactNode }) {
  const { attributes, listeners, setNodeRef, transform, transition, isDragging } = useSortable({ id });
  const style = { transform: CSS.Transform.toString(transform), transition, opacity: isDragging ? 0.5 : 1 };
  return (
    <div ref={setNodeRef} style={style} {...attributes}>
      <div {...listeners} className="cursor-grab active:cursor-grabbing">{children}</div>
    </div>
  );
}

export function Canvas() {
  const { portfolio, currentPageId, selectedSectionId, selectSection, device, moveSection, removeSection, duplicateSection, reorderSections, updateSection } = useEditorStore();
  const sensors = useSensors(useSensor(PointerSensor, { activationConstraint: { distance: 8 } }));

  if (!portfolio) return <div className="p-8 text-warm">Loading editor...</div>;

  const page = portfolio.pages.find(p => p.id === currentPageId);
  if (!page) return <div className="p-8 text-warm">No page selected.</div>;

  const deviceWidth = device === 'mobile' ? '375px' : device === 'tablet' ? '768px' : '100%';

  function onDragEnd(e: DragEndEvent) {
    const { active, over } = e;
    if (over && active.id !== over.id) reorderSections(active.id as string, over.id as string);
  }

  return (
    <div className="p-6 overflow-auto h-full bg-graphite/30">
      <div className="mx-auto bg-white transition-all" style={{ width: deviceWidth, maxWidth: '100%' }}>
        <DndContext sensors={sensors} collisionDetection={closestCenter} onDragEnd={onDragEnd}>
          <SortableContext items={page.sections.map(s => s.id)} strategy={verticalListSortingStrategy}>
            {page.sections.map((section, idx) => (
              <SortableSection key={section.id} id={section.id}>
                <div
                  onClick={() => selectSection(section.id)}
                  className={cn(
                    'relative group',
                    selectedSectionId === section.id && 'ring-2 ring-lime ring-offset-2 ring-offset-ink',
                    section.hidden && 'opacity-40'
                  )}>
                  <SectionRenderer section={section} portfolio={portfolio} editable />
                  <div className="absolute top-2 right-2 opacity-0 group-hover:opacity-100 focus-within:opacity-100 transition-opacity z-10 flex gap-1 bg-ink/90 backdrop-blur p-1 rounded">
                    <button onClick={(e) => { e.stopPropagation(); moveSection(section.id, -1); }} disabled={idx === 0}
                      className="p-1.5 hover:bg-graphite rounded disabled:opacity-30" title="Move up">
                      <ArrowUp size={14} className="text-paper" />
                    </button>
                    <button onClick={(e) => { e.stopPropagation(); moveSection(section.id, 1); }} disabled={idx === page.sections.length - 1}
                      className="p-1.5 hover:bg-graphite rounded disabled:opacity-30" title="Move down">
                      <ArrowDown size={14} className="text-paper" />
                    </button>
                    <button onClick={(e) => { e.stopPropagation(); duplicateSection(section.id); }}
                      className="p-1.5 hover:bg-graphite rounded" title="Duplicate">
                      <Copy size={14} className="text-paper" />
                    </button>
                    <button onClick={(e) => { e.stopPropagation(); updateSection(section.id, { hidden: !section.hidden }); }}
                      className="p-1.5 hover:bg-graphite rounded" title="Hide">
                      <EyeOff size={14} className="text-paper" />
                    </button>
                    <button onClick={(e) => { e.stopPropagation(); removeSection(section.id); }}
                      className="p-1.5 hover:bg-red-600 rounded" title="Delete">
                      <Trash2 size={14} className="text-paper" />
                    </button>
                  </div>
                </div>
              </SortableSection>
            ))}
          </SortableContext>
        </DndContext>
        {page.sections.length === 0 && (
          <div className="p-16 text-center border border-dashed border-warm/40">
            <p className="font-display text-2xl text-ink">Empty page</p>
            <p className="text-warm mt-2 text-sm">Add a section from the left panel.</p>
          </div>
        )}
      </div>
    </div>
  );
}
