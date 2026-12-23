'use client';
import { useEffect } from 'react';
import { useRouter } from 'next/navigation';

export default function Home() {
  const router = useRouter();
  useEffect(() => { router.replace('/studio'); }, [router]);
  return (
    <div className="min-h-screen flex items-center justify-center">
      <p className="text-warm font-mono text-sm">Loading PortfolioPro...</p>
    </div>
  );
}
