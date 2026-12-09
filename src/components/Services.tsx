import {
  Megaphone,
  PenTool,
  MessageSquareHeart,
  Clapperboard,
  Globe,
  ChartNoAxesCombined,
  type LucideIcon,
} from 'lucide-react';

interface ServiceItem {
  title: string;
  description: string;
  icon: LucideIcon;
}

const SERVICES: ServiceItem[] = [
  {
    title: 'Publicidad Digital',
    description: 'Campañas en Meta Ads, Google Ads, TikTok Ads y LinkedIn Ads.',
    icon: Megaphone,
  },
  {
    title: 'Branding',
    description: 'Diseño de identidad visual, logotipos y posicionamiento.',
    icon: PenTool,
  },
  {
    title: 'Redes Sociales',
    description: 'Gestión profesional de Instagram, Facebook, TikTok y LinkedIn.',
    icon: MessageSquareHeart,
  },
  {
    title: 'Producción Audiovisual',
    description: 'Videos publicitarios, fotografía y contenido de alto impacto.',
    icon: Clapperboard,
  },
  {
    title: 'Desarrollo Web',
    description: 'Landing pages, páginas corporativas y tiendas online.',
    icon: Globe,
  },
  {
    title: 'Estrategia de Marketing',
    description: 'Análisis de mercado, embudos de venta y automatización.',
    icon: ChartNoAxesCombined,
  },
];

export function Services() {
  return (
    <section id="servicios" className="relative py-14 sm:py-18">
      {/* Soft center ambient glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-1/2 -z-10 h-[380px] w-[640px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(ellipse,rgba(128,34,245,0.14)_0%,transparent_70%)] blur-3xl"
      />

      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        {/* Section Title */}
        <div className="text-center">
          <h2 className="font-display text-2xl font-extrabold tracking-[0.06em] text-white uppercase sm:text-3xl">
            Nuestros Servicios
          </h2>
          <div className="mx-auto mt-3 h-[3px] w-14 rounded-full bg-gradient-to-r from-[#EC1892] via-[#B434FF] to-[#6B1FF4] shadow-[0_0_16px_rgba(236,24,146,0.75)]" />
        </div>

        {/* 3x2 Service Grid */}
        <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {SERVICES.map((service) => {
            const Icon = service.icon;
            return (
              <article
                key={service.title}
                className="service-card group relative flex flex-col items-center rounded-2xl px-6 py-8 text-center"
              >
                {/* Neon glowing circular icon halo */}
                <div className="relative mb-5 flex h-20 w-20 items-center justify-center rounded-full neon-icon-halo transition-transform duration-300 group-hover:scale-110">
                  <div className="flex h-14 w-14 items-center justify-center rounded-full border border-[#A855F7]/30 bg-[#180B33]/80 shadow-[0_0_24px_rgba(168,85,247,0.32)] group-hover:border-[#EC1892]/55 group-hover:shadow-[0_0_28px_rgba(236,24,146,0.4)] transition-all duration-300">
                    <Icon
                      className="h-7 w-7 text-[#C482FF] transition-colors duration-300 group-hover:text-[#F45CB8]"
                      strokeWidth={1.7}
                      style={{ filter: 'drop-shadow(0 0 8px rgba(196, 130, 255, 0.7))' }}
                    />
                  </div>
                </div>

                <h3 className="font-display text-lg font-bold tracking-tight text-white">
                  {service.title}
                </h3>

                <p className="mt-2.5 max-w-[260px] text-sm leading-relaxed text-[#B9B0D0]">
                  {service.description}
                </p>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
