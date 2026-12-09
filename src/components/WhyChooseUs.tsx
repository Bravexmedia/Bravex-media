import { Check } from 'lucide-react';
import { BRAND_CONFIG } from '../config/brand';

const REASONS = [
  'Equipo especializado',
  'Estrategias basadas en datos',
  'Creatividad de nivel internacional',
  'Resultados medibles',
  'Atención personalizada',
  'Crecimiento sostenible',
];

export function WhyChooseUs() {
  return (
    <section id="nosotros" className="relative py-8 sm:py-12">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="relative overflow-hidden rounded-3xl card-glass p-7 sm:p-10 lg:p-12">
          {/* Subtle corner ambient glow */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-16 -bottom-16 h-64 w-64 rounded-full bg-[radial-gradient(circle,rgba(236,24,146,0.22)_0%,rgba(116,30,244,0.16)_50%,transparent_72%)] blur-2xl"
          />

          <div className="relative z-10 grid grid-cols-1 items-center gap-9 lg:grid-cols-12 lg:gap-10">
            {/* Left Checklist Column */}
            <div className="lg:col-span-6">
              <h2 className="font-display text-2xl font-extrabold tracking-[0.02em] text-white uppercase sm:text-[1.85rem] lg:text-[2.05rem] leading-tight">
                ¿Por qué elegir{' '}
                <span className="text-brand-gradient">Bravex Media?</span>
              </h2>

              <ul className="mt-7 space-y-4">
                {REASONS.map((reason) => (
                  <li key={reason} className="flex items-center gap-3.5 group">
                    <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-[#F429A0] to-[#B024F4] shadow-[0_0_14px_rgba(236,24,146,0.65)] transition-transform duration-200 group-hover:scale-110">
                      <Check className="h-3.5 w-3.5 text-white" strokeWidth={3} />
                    </span>
                    <span className="text-[15px] font-medium text-[#E6DFF7] sm:text-base">
                      {reason}
                    </span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Right Analytics Visual Column */}
            <div className="lg:col-span-6">
              <div className="relative overflow-hidden rounded-2xl border border-purple-400/20 bg-[#0A0516] shadow-[0_20px_50px_-15px_rgba(122,30,244,0.35)]">
                <img
                  src={BRAND_CONFIG.analyticsImageSrc}
                  alt="Panel de métricas y analítica digital en tiempo real de Bravex Media"
                  className="aspect-[16/10] w-full object-cover object-center transition-transform duration-500 hover:scale-[1.03]"
                  loading="lazy"
                />
                {/* Soft edge blend vignette */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 rounded-2xl ring-1 ring-inset ring-purple-300/15"
                  style={{
                    background:
                      'radial-gradient(ellipse at center, transparent 58%, rgba(11, 6, 23, 0.65) 100%)',
                  }}
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
