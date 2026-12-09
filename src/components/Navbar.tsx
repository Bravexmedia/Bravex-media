import { useState, useEffect } from 'react';
import { Menu, X, Rocket, Calendar } from 'lucide-react';
import { BrandLogo } from './BrandLogo';
import { BRAND_CONFIG } from '../config/brand';

const NAV_LINKS = [
  { label: 'Servicios', href: '#servicios' },
  { label: 'Nosotros', href: '#nosotros' },
  { label: 'Proceso', href: '#proceso' },
  { label: 'Contacto', href: '#contacto' },
];

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 18);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileOpen]);

  return (
    <header
      className={`sticky top-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-[#07040F]/85 backdrop-blur-xl border-b border-purple-500/15 shadow-[0_8px_32px_rgba(0,0,0,0.45)]'
          : 'bg-transparent border-b border-transparent'
      }`}
    >
      <div className="mx-auto flex max-w-6xl items-center justify-between px-5 py-4 sm:px-8">
        <BrandLogo />

        {/* Desktop navigation */}
        <nav className="hidden items-center gap-8 md:flex" aria-label="Navegación principal">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm font-medium text-[#D5CCE8] transition-colors duration-200 hover:text-white relative after:absolute after:-bottom-1 after:left-0 after:h-[2px] after:w-0 after:bg-gradient-to-r after:from-[#EC1892] after:to-[#7A1EF4] after:transition-all after:duration-200 hover:after:w-full"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="hidden items-center gap-3 md:flex">
          <a
            href={BRAND_CONFIG.whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-xl px-4 py-2 text-xs font-semibold text-[#E5DDF5] border border-white/20 bg-white/[0.04] hover:border-[#EC1892]/60 hover:bg-purple-500/15 transition-all duration-200"
          >
            Agendar reunión
          </a>
          <a
            href={BRAND_CONFIG.proposalHref}
            className="btn-primary-gradient inline-flex items-center gap-2 rounded-xl px-4 py-2 text-xs font-semibold text-white"
          >
            <Rocket className="h-3.5 w-3.5" />
            Solicitar propuesta
          </a>
        </div>

        {/* Mobile hamburger button matching mockup */}
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          className="cursor-pointer inline-flex h-10 w-10 items-center justify-center rounded-xl text-white/90 hover:bg-white/10 transition-colors md:hidden"
          aria-label={mobileOpen ? 'Cerrar menú' : 'Abrir menú'}
          aria-expanded={mobileOpen}
        >
          {mobileOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6 stroke-[1.75]" />}
        </button>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="fixed inset-x-0 top-[76px] bottom-0 z-50 bg-[#07040F]/95 backdrop-blur-2xl border-t border-purple-500/20 px-6 py-8 md:hidden flex flex-col justify-between">
          <nav className="flex flex-col gap-2" aria-label="Menú móvil">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="rounded-xl px-4 py-3.5 text-lg font-semibold text-[#EAE4F8] hover:bg-purple-500/15 hover:text-white transition-colors"
              >
                {link.label}
              </a>
            ))}
          </nav>

          <div className="flex flex-col gap-3 pt-6 border-t border-purple-500/20">
            <a
              href={BRAND_CONFIG.proposalHref}
              onClick={() => setMobileOpen(false)}
              className="btn-primary-gradient flex w-full items-center justify-center gap-2.5 rounded-xl px-5 py-3.5 text-sm font-bold text-white"
            >
              <Rocket className="h-4 w-4" />
              Solicitar propuesta
            </a>
            <a
              href={BRAND_CONFIG.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setMobileOpen(false)}
              className="btn-secondary-glass flex w-full items-center justify-center gap-2.5 rounded-xl px-5 py-3.5 text-sm font-semibold text-white"
            >
              <Calendar className="h-4 w-4" />
              Agendar reunión
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
