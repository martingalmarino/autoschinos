import LandingPage, { landingMetadata } from '@/components/LandingPage';

const PATH = '/autos-chinos-hibridos-argentina';

export const metadata = landingMetadata(PATH);

export default function AutosChinosHibridosArgentinaPage() {
  return <LandingPage path={PATH} />;
}
