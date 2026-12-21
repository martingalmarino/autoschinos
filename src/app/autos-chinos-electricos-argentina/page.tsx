import LandingPage, { landingMetadata } from '@/components/LandingPage';

const PATH = '/autos-chinos-electricos-argentina';

export const revalidate = 3600;

export const metadata = landingMetadata(PATH);

export default function AutosChinosElectricosArgentinaPage() {
  return <LandingPage path={PATH} />;
}
