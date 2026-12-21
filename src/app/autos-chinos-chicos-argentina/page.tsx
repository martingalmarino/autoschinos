import LandingPage, { landingMetadata } from '@/components/LandingPage';

const PATH = '/autos-chinos-chicos-argentina';

export const revalidate = 3600;

export const metadata = landingMetadata(PATH);

export default function AutosChinosChicosArgentinaPage() {
  return <LandingPage path={PATH} />;
}
