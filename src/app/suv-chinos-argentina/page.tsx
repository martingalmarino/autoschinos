import LandingPage, { landingMetadata } from '@/components/LandingPage';

const PATH = '/suv-chinos-argentina';

export const metadata = landingMetadata(PATH);

export default function SuvChinosArgentinaPage() {
  return <LandingPage path={PATH} />;
}
