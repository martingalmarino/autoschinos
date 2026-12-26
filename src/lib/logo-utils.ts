import { brandSlug } from '@/lib/catalog';

const LOGO_FILES = new Set([
  'baic',
  'byd',
  'changan',
  'chery',
  'dfsk',
  'dongfeng',
  'faw',
  'foton',
  'geely',
  'great-wall',
  'haval',
  'jac',
  'jmev',
  'forthing',
  'gac',
  'arcfox',
  'maxus',
  'jmc',
  'shineray',
  'rely',
  'skywell',
  'jetour',
  'kaiyi',
  'kyc',
  'leapmotor',
  'lifan',
  'lynk-co',
  'mg',
  'omoda',
  'ora',
  'soueast',
  'tank',
]);

const BRAND_LOGO_CREDIT: Record<string, string> = {
  jetour: 'Imagen: Jetour',
  leapmotor: 'Imagen: Leapmotor Argentina',
  'lynk-co': 'Imagen: Lynk & Co Argentina',
  tank: 'Imagen: GWM Argentina',
  kaiyi: 'Imagen: Kaiyi Argentina',
  kyc: 'Imagen: KYC',
  omoda: 'Imagen: OMODA',
  jmev: 'Imagen: JMEV Argentina',
  forthing: 'Imagen: Forthing Argentina',
  gac: 'Imagen: GAC Motor Argentina',
  arcfox: 'Imagen: Arcfox Argentina',
  maxus: 'Imagen: Maxus Argentina',
  jmc: 'Imagen: JMC Argentina',
  shineray: 'Imagen: Shineray Argentina',
  rely: 'Imagen: Rely Argentina',
  skywell: 'Imagen: Skywell Argentina',
  ora: 'Imagen: ORA',
  soueast: 'Imagen: SOUEAST Argentina',
};

export function getBrandLogo(brandName: string): string {
  const normalizedName = brandSlug(brandName);
  if (!LOGO_FILES.has(normalizedName)) {
    return getBrandFallbackLogo(brandName);
  }
  return `/images/brands/logos/${normalizedName}-logo.png`;
}

export function getBrandLogoCredit(brandName: string): string | undefined {
  const normalizedName = brandSlug(brandName);
  return BRAND_LOGO_CREDIT[normalizedName];
}

export function getBrandFallbackLogo(
  brandName: string,
  color: string = '#6B7280'
): string {
  const svgContent = `
    <svg width="80" height="80" viewBox="0 0 80 80" fill="none" xmlns="http://www.w3.org/2000/svg">
      <circle cx="40" cy="40" r="40" fill="${color}"/>
      <text x="40" y="50" text-anchor="middle" fill="white" font-family="Arial, sans-serif" font-size="16" font-weight="bold">
        ${brandName.charAt(0).toUpperCase()}
      </text>
    </svg>
  `;
  return `data:image/svg+xml;base64,${Buffer.from(svgContent).toString('base64')}`;
}

export const brandColors: Record<string, string> = {
  jac: '#FF6347',
  chery: '#E11D48',
  geely: '#0056B3',
  haval: '#637487',
  byd: '#00A6F6',
  dfsk: '#8B5CB0',
  baic: '#6B7280',
  foton: '#6B7280',
  mg: '#8B5CB0',
  lifan: '#EF4444',
  dongfeng: '#8B5CB0',
  'great-wall': '#6B7280',
  changan: '#9C40B3',
  faw: '#1E40AF',
};

export function getBrandColor(brandName: string): string {
  const normalizedName = brandSlug(brandName);
  return brandColors[normalizedName] || '#6B7280';
}
