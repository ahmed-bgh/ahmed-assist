import type { Metadata } from 'next';
import Home from '@/app/page';
import { CompanionDrafts } from '@/components/companion-drafts';

export const metadata: Metadata = {
  title: 'Section Companion Drafts',
  description: 'Three scroll-driven 3D companion concepts for Ahmed Assist.',
  robots: { index: false, follow: false },
};

export default function CompanionDraftPage() {
  return (
    <>
      <CompanionDrafts />
      <Home companionDraft />
    </>
  );
}
