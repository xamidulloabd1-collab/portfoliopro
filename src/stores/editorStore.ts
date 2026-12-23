'use client';
import { create } from 'zustand';
import type { Portfolio, SectionConfig } from '@/types';
import { savePortfolio } from '@/lib/database/repository';
import { nanoid } from 'nanoid';
import { defaultPropsFor } from '@/constants';

interface EditorState {
  portfolio: Portfolio | null;
  currentPageId: string | null;
  selectedSectionId: string | null;
  device: 'desktop' | 'tablet' | 'mobile';
  dirty: boolean;
  saving: boolean;
  lastSaved: number | null;
  history: Portfolio[];
  historyIndex: number;

  load: (p: Portfolio) => void;
  setDevice: (d: 'desktop' | 'tablet' | 'mobile') => void;
  selectSection: (id: string | null) => void;
  setCurrentPage: (id: string) => void;
  addSection: (type: string) => void;
  updateSection: (id: string, patch: Partial<SectionConfig>) => void;
  updateSectionProps: (id: string, props: Record<string, any>) => void;
  removeSection: (id: string) => void;
  duplicateSection: (id: string) => void;
  moveSection: (id: string, dir: -1 | 1) => void;
  reorderSections: (activeId: string, overId: string) => void;
  updateTheme: (patch: Partial<Portfolio['theme']>) => void;
  updateProfile: (patch: Partial<Portfolio['profile']>) => void;
  updatePortfolio: (patch: Partial<Portfolio>) => void;
  save: () => Promise<void>;
  undo: () => void;
  redo: () => void;
  pushSnapshot: () => void;
}

export const useEditorStore = create<EditorState>((set, get) => ({
  portfolio: null, currentPageId: null, selectedSectionId: null,
  device: 'desktop', dirty: false, saving: false, lastSaved: null,
  history: [], historyIndex: -1,

  load: (p) => set({
    portfolio: structuredClone(p),
    currentPageId: p.pages[0]?.id ?? null,
    selectedSectionId: null,
    history: [structuredClone(p)],
    historyIndex: 0, dirty: false,
  }),

  setDevice: (device) => set({ device }),
  selectSection: (id) => set({ selectedSectionId: id }),
  setCurrentPage: (id) => set({ currentPageId: id, selectedSectionId: null }),

  pushSnapshot: () => {
    const { portfolio, history, historyIndex } = get();
    if (!portfolio) return;
    const trimmed = history.slice(0, historyIndex + 1);
    const next = [...trimmed, structuredClone(portfolio)].slice(-50);
    set({ history: next, historyIndex: next.length - 1 });
  },

  addSection: (type) => {
    const { portfolio, currentPageId, pushSnapshot } = get();
    if (!portfolio || !currentPageId) return;
    pushSnapshot();
    const newSection: SectionConfig = {
      id: nanoid(), type: type as any, variant: 'default',
      props: defaultPropsFor(type), style: {},
    };
    const updated: Portfolio = {
      ...portfolio,
      pages: portfolio.pages.map(p =>
        p.id === currentPageId ? { ...p, sections: [...p.sections, newSection] } : p
      ),
    };
    set({ portfolio: updated, selectedSectionId: newSection.id, dirty: true });
  },

  updateSection: (id, patch) => {
    const { portfolio, currentPageId } = get();
    if (!portfolio || !currentPageId) return;
    const updated: Portfolio = {
      ...portfolio,
      pages: portfolio.pages.map(p =>
        p.id === currentPageId
          ? { ...p, sections: p.sections.map(s => s.id === id ? { ...s, ...patch } : s) }
          : p
      ),
    };
    set({ portfolio: updated, dirty: true });
  },

  updateSectionProps: (id, props) => {
    const { portfolio, currentPageId } = get();
    if (!portfolio || !currentPageId) return;
    const updated: Portfolio = {
      ...portfolio,
      pages: portfolio.pages.map(p =>
        p.id === currentPageId
          ? { ...p, sections: p.sections.map(s => s.id === id ? { ...s, props: { ...s.props, ...props } } : s) }
          : p
      ),
    };
    set({ portfolio: updated, dirty: true });
  },

  removeSection: (id) => {
    const { portfolio, currentPageId, pushSnapshot } = get();
    if (!portfolio || !currentPageId) return;
    pushSnapshot();
    const updated: Portfolio = {
      ...portfolio,
      pages: portfolio.pages.map(p =>
        p.id === currentPageId ? { ...p, sections: p.sections.filter(s => s.id !== id) } : p
      ),
    };
    set({ portfolio: updated, selectedSectionId: null, dirty: true });
  },

  duplicateSection: (id) => {
    const { portfolio, currentPageId } = get();
    if (!portfolio || !currentPageId) return;
    const updated: Portfolio = {
      ...portfolio,
      pages: portfolio.pages.map(p => {
        if (p.id !== currentPageId) return p;
        const idx = p.sections.findIndex(s => s.id === id);
        if (idx < 0) return p;
        const copy = { ...structuredClone(p.sections[idx]), id: nanoid() };
        const sections = [...p.sections];
        sections.splice(idx + 1, 0, copy);
        return { ...p, sections };
      }),
    };
    set({ portfolio: updated, dirty: true });
  },

  moveSection: (id, dir) => {
    const { portfolio, currentPageId } = get();
    if (!portfolio || !currentPageId) return;
    const updated: Portfolio = {
      ...portfolio,
      pages: portfolio.pages.map(p => {
        if (p.id !== currentPageId) return p;
        const idx = p.sections.findIndex(s => s.id === id);
        const target = idx + dir;
        if (idx < 0 || target < 0 || target >= p.sections.length) return p;
        const sections = [...p.sections];
        [sections[idx], sections[target]] = [sections[target], sections[idx]];
        return { ...p, sections };
      }),
    };
    set({ portfolio: updated, dirty: true });
  },

  reorderSections: (activeId, overId) => {
    const { portfolio, currentPageId } = get();
    if (!portfolio || !currentPageId) return;
    const updated: Portfolio = {
      ...portfolio,
      pages: portfolio.pages.map(p => {
        if (p.id !== currentPageId) return p;
        const from = p.sections.findIndex(s => s.id === activeId);
        const to = p.sections.findIndex(s => s.id === overId);
        if (from < 0 || to < 0) return p;
        const sections = [...p.sections];
        const [moved] = sections.splice(from, 1);
        sections.splice(to, 0, moved);
        return { ...p, sections };
      }),
    };
    set({ portfolio: updated, dirty: true });
  },

  updateTheme: (patch) => {
    const { portfolio } = get();
    if (!portfolio) return;
    set({
      portfolio: { ...portfolio, theme: { ...portfolio.theme, ...patch } },
      dirty: true,
    });
  },

  updateProfile: (patch) => {
    const { portfolio } = get();
    if (!portfolio) return;
    set({
      portfolio: { ...portfolio, profile: { ...portfolio.profile, ...patch } },
      dirty: true,
    });
  },

  updatePortfolio: (patch) => {
    const { portfolio } = get();
    if (!portfolio) return;
    set({ portfolio: { ...portfolio, ...patch }, dirty: true });
  },

  save: async () => {
    const { portfolio } = get();
    if (!portfolio) return;
    set({ saving: true });
    await savePortfolio(portfolio);
    set({ saving: false, dirty: false, lastSaved: Date.now() });
  },

  undo: () => {
    const { history, historyIndex } = get();
    if (historyIndex <= 0) return;
    const newIndex = historyIndex - 1;
    set({ portfolio: structuredClone(history[newIndex]), historyIndex: newIndex, dirty: true });
  },

  redo: () => {
    const { history, historyIndex } = get();
    if (historyIndex >= history.length - 1) return;
    const newIndex = historyIndex + 1;
    set({ portfolio: structuredClone(history[newIndex]), historyIndex: newIndex, dirty: true });
  },
}));
