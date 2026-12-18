import { Metadata } from 'next';
import PartnersPage from "@/components/partners/PartnersPage";
import StructuredData from '@/components/seo/StructuredData';
import { generateMetadata as genMeta, generateBreadcrumbSchema, generateWebPageSchema } from '@/lib/seo';

export const metadata: Metadata = genMeta({
  title: 'Partners - Chessncode',
  description: 'Meet the organizations connected to ChessNCode. Promoting Queens is currently our fiscal host, supporting our mission to empower girls and women through chess and technology education.',
  keywords: [
    'partners',
    'partnerships',
    'Promoting Queens',
    'sponsors',
    'supporters',
    'collaboration',
    'corporate partners',
  ],
  url: '/partners',
});

export default function page() {
  const breadcrumbSchema = generateBreadcrumbSchema([
    { name: 'Home', url: '/' },
    { name: 'Partners', url: '/partners' },
  ]);

  const webpageSchema = generateWebPageSchema({
    title: 'Partners - Chessncode',
    description: 'Meet the organizations connected to ChessNCode. Promoting Queens is currently our fiscal host, supporting our mission to empower girls and women through chess and technology education.',
    url: '/partners',
  });

  return (
    <>
      <StructuredData data={[breadcrumbSchema, webpageSchema]} />
      <PartnersPage />
    </>
  );
}
