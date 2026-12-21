import LandingPage, { landingMetadata } from '@/components/LandingPage';

const PATH = '/autos-chinos-mas-baratos-argentina';

export const revalidate = 3600;

export const metadata = landingMetadata(PATH);

export default function AutosChinosMasBaratosArgentinaPage() {
  return <LandingPage path={PATH} />;
}
