import LandingPage, { landingMetadata } from '@/components/LandingPage';

const PATH = '/autos-chinos-mas-baratos-argentina';

/** liveCopy oculta enlaces a notas todavía no publicadas. */
export const revalidate = 3600;

export const metadata = landingMetadata(PATH);

export default function AutosChinosMasBaratosArgentinaPage() {
  return <LandingPage path={PATH} />;
}
