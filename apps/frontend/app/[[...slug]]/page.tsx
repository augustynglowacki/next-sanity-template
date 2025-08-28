import type { Metadata, ResolvingMetadata } from 'next';
import { notFound } from 'next/navigation';
import PageLayout from '@/components/templates/page-layout/page-layout';
import { generatePageMetadata } from '@/lib/metadata/generate-page-metadata';
import { getPageData } from '@/lib/sanity/queries';

export const dynamic = 'force-static';

export async function generateStaticParams() {
  return [];
}

export async function generateMetadata(
  { params }: { params: Promise<{ slug: string[] }> },
  parent: ResolvingMetadata
): Promise<Metadata> {
  const { slug } = await params;
  const page = await getPageData(slug?.join('/') || '/');
  return generatePageMetadata(page, parent);
}

export default async function Page({ params }: { params: Promise<{ slug: string[] }> }) {
  const { slug } = await params;
  const page = await getPageData(slug?.join('/') || '/');
  if (!page) notFound();

  return <PageLayout sections={page.sections} />;
}
