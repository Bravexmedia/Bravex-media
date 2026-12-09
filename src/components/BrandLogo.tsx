import { BRAND_CONFIG } from '../config/brand';

interface BrandLogoProps {
  size?: 'sm' | 'md';
  className?: string;
}

export function BrandLogo({ size = 'md', className = '' }: BrandLogoProps) {
  const imgSize = size === 'sm' ? 'h-10 w-auto' : 'h-11 w-auto sm:h-12';
  const textSize = size === 'sm' ? 'text-[15px] leading-[1.05]' : 'text-[17px] sm:text-[19px] leading-[1.05]';

  return (
    <a
      href="#inicio"
      className={`group inline-flex items-center gap-2.5 focus:outline-none ${className}`}
      aria-label={`${BRAND_CONFIG.fullName} - Inicio`}
    >
      <span className="relative flex shrink-0 items-center justify-center transition-transform duration-300 group-hover:scale-105">
        <img
          src={BRAND_CONFIG.logoSrc}
          alt={`Logo de ${BRAND_CONFIG.fullName}`}
          className={`${imgSize} object-contain select-none`}
          style={{
            filter: 'drop-shadow(0 0 12px rgba(236, 24, 146, 0.5))',
          }}
        />
      </span>
      <span className={`font-display flex flex-col font-extrabold tracking-tight text-white ${textSize}`}>
        <span>{BRAND_CONFIG.nameLine1}</span>
        <span>{BRAND_CONFIG.nameLine2}</span>
      </span>
    </a>
  );
}
