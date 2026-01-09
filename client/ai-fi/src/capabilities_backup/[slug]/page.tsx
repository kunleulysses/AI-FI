import { notFound } from 'next/navigation';
import { ShellLayout } from '@/components/ShellLayout';
import { capabilities, type Capability } from '@/lib/data';
import CapabilityDetailClient from './CapabilityDetailClient';
import Link from 'next/link';

export const dynamicParams = true;

// Pre-render capability pages for static export
export function generateStaticParams() {
  return capabilities.map(({ slug }) => ({ slug }));
}

export default async function CapabilityPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const capability = capabilities.find((c) => c.slug === slug);
  if (!capability) notFound();

  return (
    <ShellLayout>
      <div className="max-w-4xl mx-auto">
        <Link
          href="/capabilities"
          className="inline-flex items-center gap-2 text-[var(--muted)] hover:text-[var(--text)] transition-colors mb-8"
        >
          ← Back to Capabilities
        </Link>
      </div>
      <CapabilityDetailClient capability={capability as Capability} />
    </ShellLayout>
  );
}
