/**
 * Configuración central de marca de Bravex Media.
 *
 * Logo oficial activo: `/images/logo.png`
 * Versión alternativa guardada: `/images/logo-placeholder.jpg`
 */
export const BRAND_CONFIG = {
  nameLine1: 'Bravex',
  nameLine2: 'Media',
  fullName: 'Bravex Media',
  tagline: 'AGENCIA DE PUBLICIDAD PREMIUM',
  year: 2026,
  logoSrc: '/images/logo.png',
  heroMascotSrc: '/images/logo.png',
  // Visual alternativo guardado en caso de querer alternarlo:
  altPandaSrc: '/images/logo-placeholder.jpg',
  analyticsImageSrc: '/images/analytics-laptop.jpg',
  contactEmail: 'bravex@bravexmedia.lat',
  proposalHref: 'mailto:bravex@bravexmedia.lat?subject=Solicitud%20de%20propuesta%20-%20Bravex%20Media',
  whatsappNumber: '528144054642',
  whatsappUrl: 'https://wa.me/528144054642',
  social: {
    instagram: 'https://www.instagram.com/bravexmedia/',
  },
} as const;
