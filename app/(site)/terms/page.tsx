import { LegalPage } from '@/components/LegalPage';
import { buildMetadata } from '@/lib/metadata';

export const metadata = buildMetadata({ path: '/terms', title: 'Terms of use | Pregio Crest', description: 'Terms of use for the Pregio Crest website.' });

export default function Page() {
  return <LegalPage doc="terms" />;
}
