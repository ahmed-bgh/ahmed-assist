import type { Metadata } from 'next';
import { HeaderDrafts } from '@/components/header-drafts';

export const metadata: Metadata = {
  title: 'Interactive Header Drafts',
  description: 'Three interactive 3D header concepts for Ahmed Assist.',
  robots: { index: false, follow: false },
};

export default function HeaderDraftsPage() {
  return <HeaderDrafts />;
}
