import { LegalPage } from '@/components/LegalPage';
import { buildMetadata } from '@/lib/metadata';

export const metadata = buildMetadata({ path: '/disclaimer', title: 'Disclaimer | Pregio Crest', description: 'Disclaimer for the Pregio Crest website.' });

export default function Page() {
  return <LegalPage doc="disclaimer" />;
}
