'use client';
import { useLiveQuery } from 'dexie-react-hooks';
import { listMedia, addMedia, deleteMedia } from '@/lib/database/repository';
import { Button } from '@/components/ui/Button';
import { toast } from 'sonner';
import { Upload, Trash2 } from 'lucide-react';

export default function MediaPage() {
  const media = useLiveQuery(() => listMedia(), []) ?? [];

  async function handleUpload(e: React.ChangeEvent<HTMLInputElement>) {
    const files = e.target.files;
    if (!files) return;
    for (const file of Array.from(files)) {
      if (file.size > 5 * 1024 * 1024) {
        toast.error(`${file.name} too large (max 5MB)`);
        continue;
      }
      const dataUrl = await new Promise<string>((resolve, reject) => {
        const reader = new FileReader();
        reader.onload = () => resolve(reader.result as string);
        reader.onerror = reject;
        reader.readAsDataURL(file);
      });
      await addMedia({ name: file.name, mime: file.type, size: file.size, dataUrl });
      toast.success(`Uploaded ${file.name}`);
    }
    e.target.value = '';
  }

  return (
    <div className="p-8">
      <header className="mb-8 flex items-end justify-between">
        <div>
          <p className="text-xs font-mono text-warm uppercase tracking-widest mb-2">Studio / Media</p>
          <h1 className="text-5xl font-display leading-none">Media Library</h1>
          <p className="text-warm mt-3 text-sm">{media.length} asset{media.length === 1 ? '' : 's'}</p>
        </div>
        <label>
          <input type="file" accept="image/*" multiple onChange={handleUpload} className="hidden" />
          <span className="inline-flex items-center gap-2 px-4 py-2 bg-lime text-ink rounded font-medium cursor-pointer text-sm hover:bg-paper">
            <Upload size={16} /> Upload
          </span>
        </label>
      </header>

      {media.length === 0 ? (
        <div className="border border-dashed border-graphite rounded-lg p-16 text-center">
          <p className="text-warm">No media yet. Upload images above.</p>
        </div>
      ) : (
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {media.map(m => (
            <div key={m.id} className="border border-graphite rounded-lg overflow-hidden group">
              <div className="aspect-square bg-graphite/30">
                <img src={m.dataUrl} alt={m.alt || m.name} className="w-full h-full object-cover" />
              </div>
              <div className="p-3 flex items-center justify-between">
                <div className="min-w-0">
                  <p className="text-xs truncate text-paper">{m.name}</p>
                  <p className="text-xs text-warm font-mono">{(m.size / 1024).toFixed(0)} KB</p>
                </div>
                <button onClick={() => deleteMedia(m.id)} className="p-1 text-warm hover:text-red-500">
                  <Trash2 size={14} />
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
