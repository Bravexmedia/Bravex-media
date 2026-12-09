/**
 * Configuración central de marca de Bravex Media.
 *
 * Logo oficial activo: `public/images/logo.png`
 * Versión alternativa guardada: `public/images/logo-placeholder.jpg`
 */
const asset = (path: string) => `${import.meta.env.BASE_URL}${path}`;

export const BRAND_CONFIG = {
  nameLine1: 'Bravex',
  nameLine2: 'Media',
  fullName: 'Bravex Media',
  tagline: 'AGENCIA DE PUBLICIDAD PREMIUM',
  year: 2026,
  logoSrc: asset('images/logo.png'),
  heroMascotSrc: asset('images/logo.png'),
  // Visual alternativo guardado en caso de querer alternarlo:
  altPandaSrc: asset('images/logo-placeholder.jpg'),
  analyticsImageSrc: asset('images/analytics-laptop.jpg'),
  contactEmail: 'bravex@bravexmedia.lat',
  proposalHref: 'mailto:bravex@bravexmedia.lat?subject=Solicitud%20de%20propuesta%20-%20Bravex%20Media',
  whatsappNumber: '528144054642',
  whatsappUrl: 'https://wa.me/528144054642',
  social: {
    instagram: 'https://www.instagram.com/bravexmedia/',
  },
} as const;
