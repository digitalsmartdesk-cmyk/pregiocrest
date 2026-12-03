import { LegalPage } from '@/components/LegalPage';
import { buildMetadata } from '@/lib/metadata';

export const metadata = buildMetadata({ path: '/privacy', title: 'Privacy policy | Pregio Crest', description: 'Privacy policy for the Pregio Crest website.' });

export default function Page() {
  return <LegalPage doc="privacy" />;
}
