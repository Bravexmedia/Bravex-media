import { useState, useEffect } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';

interface BrandItem {
  id: string;
  name: string;
  renderLogo: () => React.ReactNode;
}

const BRANDS: BrandItem[] = [
  {
    id: 'bimbo',
    name: 'BIMBO',
    renderLogo: () => (
      <svg viewBox="0 0 156 54" className="h-9 sm:h-10 w-auto fill-white" aria-label="BIMBO">
        <path d="M18 14 Q78 3 138 14" stroke="white" strokeWidth="2.4" fill="none" strokeLinecap="round" opacity="0.92" />
        <text
          x="78"
          y="37"
          textAnchor="middle"
          fontFamily="Outfit, system-ui, sans-serif"
          fontWeight="900"
          fontSize="26"
          letterSpacing="2.2"
        >
          BIMBO
        </text>
        <path d="M16 44 Q78 52 140 44" stroke="white" strokeWidth="2.6" fill="none" strokeLinecap="round" />
      </svg>
    ),
  },
  {
    id: 'coca-cola',
    name: 'Coca-Cola',
    renderLogo: () => (
      <svg viewBox="0 0 180 54" className="h-9 sm:h-11 w-auto fill-white" aria-label="Coca-Cola">
        <text
          x="90"
          y="35"
          textAnchor="middle"
          fontFamily="Georgia, 'Times New Roman', serif"
          fontStyle="italic"
          fontWeight="700"
          fontSize="30"
          letterSpacing="-0.5"
        >
          Coca-Cola
        </text>
        <path
          d="M20 43 C62 38 118 50 162 40"
          stroke="white"
          strokeWidth="2.2"
          fill="none"
          strokeLinecap="round"
          opacity="0.85"
        />
      </svg>
    ),
  },
  {
    id: 'corona',
    name: 'Corona',
    renderLogo: () => (
      <svg viewBox="0 0 156 58" className="h-10 sm:h-11 w-auto fill-white" aria-label="Corona">
        {/* Crown emblem */}
        <path
          d="M64 17 L67 8 L73 13 L78 6 L83 13 L89 8 L92 17 Z"
          fill="white"
          opacity="0.95"
        />
        <rect x="65" y="18.5" width="26" height="2" rx="1" fill="white" opacity="0.85" />
        <text
          x="78"
          y="43"
          textAnchor="middle"
          fontFamily="Georgia, 'Times New Roman', serif"
          fontWeight="700"
          fontSize="27"
          letterSpacing="0.5"
        >
          Corona
        </text>
      </svg>
    ),
  },
  {
    id: 'pepsi',
    name: 'PEPSI',
    renderLogo: () => (
      <svg viewBox="0 0 92 60" className="h-11 sm:h-12 w-auto" aria-label="PEPSI">
        <circle cx="46" cy="30" r="24" fill="none" stroke="white" strokeWidth="2.4" />
        <path
          d="M25 22 Q46 14 67 22"
          stroke="white"
          strokeWidth="2.2"
          fill="none"
          opacity="0.9"
        />
        <path
          d="M25 38 Q46 46 67 38"
          stroke="white"
          strokeWidth="2.2"
          fill="none"
          opacity="0.9"
        />
        <text
          x="46"
          y="34.5"
          textAnchor="middle"
          fill="white"
          fontFamily="Outfit, system-ui, sans-serif"
          fontWeight="900"
          fontSize="13.5"
          letterSpacing="1.2"
        >
          PEPSI
        </text>
      </svg>
    ),
  },
  {
    id: 'oxxo',
    name: 'OXXO',
    renderLogo: () => (
      <svg viewBox="0 0 144 52" className="h-9 sm:h-10 w-auto" aria-label="OXXO">
        <rect
          x="8"
          y="7"
          width="128"
          height="38"
          rx="8"
          fill="none"
          stroke="white"
          strokeWidth="3"
        />
        <rect
          x="13"
          y="12"
          width="118"
          height="28"
          rx="4"
          fill="white"
          fillOpacity="0.08"
        />
        <text
          x="72"
          y="34"
          textAnchor="middle"
          fill="white"
          fontFamily="Outfit, system-ui, sans-serif"
          fontWeight="900"
          fontSize="24"
          letterSpacing="3"
        >
          OXXO
        </text>
      </svg>
    ),
  },
];

export function BrandCarousel() {
  const [offset, setOffset] = useState(0);
  const [paused, setPaused] = useState(false);

  const total = BRANDS.length;

  useEffect(() => {
    if (paused) return;
    const timer = window.setInterval(() => {
      setOffset((prev) => (prev + 1) % total);
    }, 4500);
    return () => window.clearInterval(timer);
  }, [paused, total]);

  const handlePrev = () => setOffset((prev) => (prev - 1 + total) % total);
  const handleNext = () => setOffset((prev) => (prev + 1) % total);

  const orderedBrands = Array.from({ length: total }, (_, idx) => BRANDS[(offset + idx) % total]);

  return (
    <section className="relative py-4 sm:py-6" aria-label="Marcas que inspiran grandes campañas">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div
          className="relative rounded-2xl card-glass px-4 pt-9 pb-6 sm:px-8 sm:pt-10 sm:pb-7"
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
        >
          {/* Floating top header pill matching mockup */}
          <div className="absolute -top-4 left-1/2 -translate-x-1/2 whitespace-nowrap">
            <div className="rounded-full border border-purple-400/25 bg-[#120826] px-5 py-1.5 shadow-[0_6px_22px_rgba(0,0,0,0.65)]">
              <p className="text-[10px] sm:text-xs font-bold tracking-[0.14em] text-[#DDD1F7] uppercase">
                Marcas que inspiran grandes campañas
              </p>
            </div>
          </div>

          <div className="flex items-center justify-between gap-3 sm:gap-5">
            {/* Prev Button */}
            <button
              type="button"
              onClick={handlePrev}
              aria-label="Marca anterior"
              className="cursor-pointer flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-purple-400/25 bg-[#1D0F3A]/80 text-[#C8B7EC] transition-all duration-200 hover:border-[#EC1892]/60 hover:bg-[#2C1556] hover:text-white"
            >
              <ChevronLeft className="h-4 w-4" />
            </button>

            {/* Brand Strip */}
            <div className="flex flex-1 flex-wrap items-center justify-center gap-x-6 gap-y-4 md:grid md:grid-cols-5 md:justify-items-center md:gap-4">
              {orderedBrands.map((brand) => (
                <div
                  key={brand.id}
                  className="flex items-center justify-center transition-all duration-300 opacity-90 hover:opacity-100 hover:scale-105"
                >
                  {brand.renderLogo()}
                </div>
              ))}
            </div>

            {/* Next Button */}
            <button
              type="button"
              onClick={handleNext}
              aria-label="Siguiente marca"
              className="cursor-pointer flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-purple-400/25 bg-[#1D0F3A]/80 text-[#C8B7EC] transition-all duration-200 hover:border-[#EC1892]/60 hover:bg-[#2C1556] hover:text-white"
            >
              <ChevronRight className="h-4 w-4" />
            </button>
          </div>

          {/* Pagination Dots */}
          <div className="mt-5 flex items-center justify-center gap-2" role="tablist" aria-label="Indicadores de carrusel">
            {BRANDS.map((brand, index) => {
              const active = index === offset;
              return (
                <button
                  key={brand.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  aria-label={`Ver posición ${index + 1}`}
                  onClick={() => setOffset(index)}
                  className={`cursor-pointer h-1.5 rounded-full transition-all duration-300 ${
                    active
                      ? 'w-5 bg-gradient-to-r from-[#EC1892] to-[#8C28F5] shadow-[0_0_10px_rgba(236,24,146,0.85)]'
                      : 'w-1.5 bg-purple-300/25 hover:bg-purple-300/50'
                  }`}
                />
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
