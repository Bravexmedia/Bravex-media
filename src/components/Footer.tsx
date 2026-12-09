import { BRAND_CONFIG } from '../config/brand';
import { BrandLogo } from './BrandLogo';

const FOOTER_SERVICES = [
  'Publicidad',
  'Branding',
  'Marketing Digital',
  'Desarrollo Web',
];

export function Footer() {
  return (
    <footer className="relative mt-4 border-t border-purple-500/15 bg-[#05030B]/90">
      <div className="mx-auto max-w-6xl px-5 py-9 sm:px-8">
        <div className="flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
          {/* Left Logo */}
          <BrandLogo size="sm" />

          {/* Right Services, Instagram & Copyright */}
          <div className="flex flex-col gap-3 sm:items-end">
            {/* Services inline strip */}
            <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs font-medium text-[#D5CBEB] sm:text-sm">
              {FOOTER_SERVICES.map((item, idx) => (
                <span key={item} className="inline-flex items-center gap-2.5">
                  <a
                    href="#servicios"
                    className="transition-colors hover:text-[#F446AF]"
                  >
                    {item}
                  </a>
                  {idx < FOOTER_SERVICES.length - 1 && (
                    <span className="text-[#A855F7]" aria-hidden="true">
                      •
                    </span>
                  )}
                </span>
              ))}
            </div>

            {/* Instagram icon + Copyright */}
            <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:gap-4">
              <a
                href={BRAND_CONFIG.social.instagram}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram de Bravex Media"
                className="inline-flex items-center gap-2 self-start sm:self-auto rounded-lg px-2.5 py-1.5 text-xs font-medium text-[#C4B8DE] transition-all duration-200 hover:bg-purple-500/20 hover:text-white hover:shadow-[0_0_16px_rgba(236,24,146,0.35)]"
              >
                <svg
                  viewBox="0 0 24 24"
                  className="h-4 w-4 shrink-0"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
                  <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                  <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
                </svg>
                <span>@bravexmedia</span>
              </a>

              <p className="text-xs text-[#8D82A8]">
                © {BRAND_CONFIG.year} {BRAND_CONFIG.fullName}. Todos los derechos reservados.
              </p>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
