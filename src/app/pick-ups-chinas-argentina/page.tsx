import LandingPage, { landingMetadata } from '@/components/LandingPage';

const PATH = '/pick-ups-chinas-argentina';

export const revalidate = 15;

export const metadata = landingMetadata(PATH);

export default function PickUpsChinasArgentinaPage() {
  return <LandingPage path={PATH} />;
}
