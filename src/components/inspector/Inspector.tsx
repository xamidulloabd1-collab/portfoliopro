'use client';
import { useEditorStore } from '@/stores/editorStore';
import { Input, Textarea } from '@/components/ui/Input';
import { Button } from '@/components/ui/Button';

export function Inspector() {
  const { portfolio, currentPageId, selectedSectionId, updateSectionProps, updateSection, updateTheme, updateProfile } = useEditorStore();

  if (!portfolio) return <aside className="w-80 border-l border-graphite bg-ink p-4" />;

  const page = portfolio.pages.find(p => p.id === currentPageId);
  const section = page?.sections.find(s => s.id === selectedSectionId);

  return (
    <aside className="w-80 border-l border-graphite bg-ink p-4 overflow-y-auto">
      {!section && (
        <>
          <h3 className="text-xs font-mono text-warm uppercase tracking-widest mb-4">Portfolio Settings</h3>
          <div className="space-y-3">
            <div>
              <label className="text-xs text-warm block mb-1">Name</label>
              <Input value={portfolio.name} onChange={e => useEditorStore.setState(s => ({ portfolio: s.portfolio ? { ...s.portfolio, name: e.target.value } : null, dirty: true }))} />
            </div>
            <div>
              <label className="text-xs text-warm block mb-1">Slug</label>
              <Input value={portfolio.slug} onChange={e => useEditorStore.setState(s => ({ portfolio: s.portfolio ? { ...s.portfolio, slug: e.target.value } : null, dirty: true }))} />
            </div>
            <div>
              <label className="text-xs text-warm block mb-1">Email</label>
              <Input value={portfolio.profile.email} onChange={e => updateProfile({ email: e.target.value })} />
            </div>
            <div>
              <label className="text-xs text-warm block mb-1">Bio</label>
              <Textarea value={portfolio.profile.bio} onChange={e => updateProfile({ bio: e.target.value })} />
            </div>
            <div>
              <label className="text-xs text-warm block mb-1">Location</label>
              <Input value={portfolio.profile.location} onChange={e => updateProfile({ location: e.target.value })} />
            </div>
            <hr className="border-graphite my-4" />
            <h3 className="text-xs font-mono text-warm uppercase tracking-widest mb-4">Theme</h3>
            <div>
              <label className="text-xs text-warm block mb-1">Accent</label>
              <input type="color" value={portfolio.theme.accent} onChange={e => updateTheme({ accent: e.target.value })} className="w-full h-8 bg-graphite rounded cursor-pointer" />
            </div>
            <div>
              <label className="text-xs text-warm block mb-1">Background</label>
              <input type="color" value={portfolio.theme.background} onChange={e => updateTheme({ background: e.target.value })} className="w-full h-8 bg-graphite rounded cursor-pointer" />
            </div>
            <div>
              <label className="text-xs text-warm block mb-1">Text</label>
              <input type="color" value={portfolio.theme.text} onChange={e => updateTheme({ text: e.target.value })} className="w-full h-8 bg-graphite rounded cursor-pointer" />
            </div>
          </div>
        </>
      )}

      {section && (
        <>
          <h3 className="text-xs font-mono text-warm uppercase tracking-widest mb-4">Section: {section.type}</h3>
          <div className="space-y-3">
            {Object.entries(section.props).map(([key, value]) => {
              if (typeof value === 'string') {
                return (
                  <div key={key}>
                    <label className="text-xs text-warm block mb-1">{key}</label>
                    {value.length > 50 ? (
                      <Textarea value={value} onChange={e => updateSectionProps(section.id, { [key]: e.target.value })} />
                    ) : (
                      <Input value={value} onChange={e => updateSectionProps(section.id, { [key]: e.target.value })} />
                    )}
                  </div>
                );
              }
              if (typeof value === 'number') {
                return (
                  <div key={key}>
                    <label className="text-xs text-warm block mb-1">{key}</label>
                    <Input type="number" value={value} onChange={e => updateSectionProps(section.id, { [key]: Number(e.target.value) })} />
                  </div>
                );
              }
              return null;
            })}
            <hr className="border-graphite my-4" />
            <div>
              <label className="text-xs text-warm block mb-1">Variant</label>
              <Input value={section.variant} onChange={e => updateSection(section.id, { variant: e.target.value })} />
            </div>
          </div>
        </>
      )}
    </aside>
  );
}
