'use client';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { LayoutGrid, FolderOpen, FileText, Image as ImageIcon, Settings, Palette } from 'lucide-react';
import { cn } from '@/lib/utils';

const NAV = [
  { href: '/studio', label: 'Home', icon: LayoutGrid },
  { href: '/studio/projects', label: 'Projects', icon: FolderOpen },
  { href: '/studio/editor', label: 'Editor', icon: FileText },
  { href: '/studio/templates', label: 'Templates', icon: Palette },
  { href: '/studio/media', label: 'Media', icon: ImageIcon },
  { href: '/studio/settings', label: 'Settings', icon: Settings },
];

export function StudioSidebar() {
  const pathname = usePathname();
  return (
    <aside className="w-64 border-r border-graphite bg-ink min-h-screen p-4 flex flex-col">
      <Link href="/studio" className="block mb-8">
        <h1 className="text-2xl font-display tracking-tight">PORTFOLIO<span className="text-lime">PRO</span></h1>
        <p className="text-xs text-warm font-mono mt-1">Show your work.</p>
      </Link>
      <nav className="flex flex-col gap-1">
        {NAV.map(item => {
          const active = pathname === item.href || (item.href !== '/studio' && pathname.startsWith(item.href));
          const Icon = item.icon;
          return (
            <Link key={item.href} href={item.href}
              className={cn(
                'flex items-center gap-3 px-3 py-2 rounded text-sm transition-colors',
                active ? 'bg-lime text-ink font-semibold' : 'text-paper hover:bg-graphite/50'
              )}>
              <Icon size={16} />
              {item.label}
            </Link>
          );
        })}
      </nav>
      <div className="mt-auto text-xs text-warm font-mono pt-4 border-t border-graphite">
        <p>Local Studio</p>
        <p className="mt-1">v1.0.0</p>
      </div>
    </aside>
  );
}
