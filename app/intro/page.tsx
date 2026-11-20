import type { Metadata } from 'next';
import IntroPage from '@/components/site/IntroPage';

export const metadata: Metadata = {
  title: 'Introduction',
  robots: { index: false, follow: false },
};

export default function Page() {
  return <IntroPage />;
}
