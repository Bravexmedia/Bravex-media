import { Rocket, Calendar } from 'lucide-react';
import { BRAND_CONFIG } from '../config/brand';

export function CtaBanner() {
  return (
    <section id="contacto" className="relative py-8 sm:py-12">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="relative overflow-hidden rounded-3xl cta-banner-gradient px-7 py-9 sm:px-11 sm:py-11">
          {/* Subtle decorative highlights */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-20 -left-16 h-56 w-56 rounded-full bg-white/15 blur-3xl"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -bottom-24 -right-12 h-64 w-64 rounded-full bg-[#FF4DC4]/30 blur-3xl"
          />

          <div className="relative z-10 flex flex-col items-start justify-between gap-7 md:flex-row md:items-center">
            {/* Left Copy */}
            <div>
              <div className="flex items-center gap-3">
                <Rocket className="h-7 w-7 shrink-0 text-white drop-shadow-[0_2px_10px_rgba(255,255,255,0.45)] sm:h-8 sm:w-8" />
                <h2 className="font-display text-2xl font-extrabold tracking-tight text-white sm:text-3xl lg:text-[2.15rem]">
                  ¿Listo para crecer?
                </h2>
              </div>
              <p className="mt-2.5 text-base font-medium text-white/90 sm:text-lg">
                Tu próxima campaña comienza hoy.
              </p>
            </div>

            {/* Right Stacked Buttons matching mockup */}
            <div className="flex w-full flex-col gap-3 sm:max-w-[300px] md:w-[290px] shrink-0">
              <a
                href={BRAND_CONFIG.proposalHref}
                className="inline-flex w-full items-center justify-center gap-2.5 rounded-xl bg-white px-6 py-3.5 text-sm font-bold text-[#6E18E6] shadow-[0_10px_28px_-6px_rgba(32,6,68,0.45)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#FAF5FF] hover:shadow-[0_14px_32px_-6px_rgba(32,6,68,0.6)] active:translate-y-0"
              >
                <Rocket className="h-4 w-4 text-[#8C1CEB]" />
                <span>Solicitar propuesta</span>
              </a>

              <a
                href={BRAND_CONFIG.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex w-full items-center justify-center gap-2.5 rounded-xl border border-white/65 bg-white/10 px-6 py-3.5 text-sm font-semibold text-white backdrop-blur-md transition-all duration-200 hover:-translate-y-0.5 hover:bg-white/20 hover:border-white active:translate-y-0"
              >
                <Calendar className="h-4 w-4 text-white" />
                <span>Agendar llamada</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
