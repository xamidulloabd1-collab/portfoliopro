import { StudioSidebar } from '@/components/layout/StudioSidebar';

export default function StudioLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex min-h-screen">
      <StudioSidebar />
      <main className="flex-1 bg-ink">{children}</main>
    </div>
  );
}
