import { describe, it, expect } from 'vitest';
import { useEditorStore } from '../src/stores/editorStore';
import { DEFAULT_THEME } from '../src/constants';
import type { Portfolio } from '../src/types';

const sample: Portfolio = {
  id: 'p1', slug: 'test', name: 'Test', profession: 'Dev', direction: 'Minimal',
  pages: [{ id: 'pg1', title: 'Home', slug: 'home', isHomepage: true, showInNav: true, sections: [] }],
  theme: DEFAULT_THEME, navigation: [], projects: [],
  profile: { name: 'A', title: '', bio: '', location: '', email: '', social: [], skills: [], services: [], experience: [], education: [] },
  seo: { title: 'Test', description: '' }, createdAt: 0, updatedAt: 0,
};

describe('editorStore', () => {
  it('loads a portfolio', () => {
    useEditorStore.getState().load(sample);
    expect(useEditorStore.getState().portfolio?.id).toBe('p1');
    expect(useEditorStore.getState().currentPageId).toBe('pg1');
  });

  it('adds a section', () => {
    useEditorStore.getState().load(sample);
    useEditorStore.getState().addSection('hero');
    const page = useEditorStore.getState().portfolio!.pages[0];
    expect(page.sections.length).toBe(1);
    expect(page.sections[0].type).toBe('hero');
  });

  it('undoes section addition', () => {
    useEditorStore.getState().load(sample);
    useEditorStore.getState().addSection('hero');
    useEditorStore.getState().undo();
    const page = useEditorStore.getState().portfolio!.pages[0];
    expect(page.sections.length).toBe(0);
  });
});
