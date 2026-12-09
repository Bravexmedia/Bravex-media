import {
  Search,
  Lightbulb,
  Rocket,
  ChartNoAxesCombined,
  Target,
  ChevronRight,
  type LucideIcon,
} from 'lucide-react';

interface ProcessStep {
  number: number;
  labelLine1: string;
  labelLine2: string;
  icon: LucideIcon;
}

const STEPS: ProcessStep[] = [
  {
    number: 1,
    labelLine1: 'Descubrimos',
    labelLine2: 'tu negocio',
    icon: Search,
  },
  {
    number: 2,
    labelLine1: 'Diseñamos',
    labelLine2: 'la estrategia',
    icon: Lightbulb,
  },
  {
    number: 3,
    labelLine1: 'Lanzamos',
    labelLine2: 'las campañas',
    icon: Rocket,
  },
  {
    number: 4,
    labelLine1: 'Optimizamos',
    labelLine2: 'constantemente',
    icon: ChartNoAxesCombined,
  },
  {
    number: 5,
    labelLine1: 'Escalamos',
    labelLine2: 'resultados',
    icon: Target,
  },
];

export function Process() {
  return (
    <section id="proceso" className="relative py-8 sm:py-12">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="relative overflow-hidden rounded-3xl card-glass px-6 py-10 sm:px-10 sm:py-12">
          {/* Ambient glow */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute left-1/2 top-1/2 -z-10 h-56 w-3/4 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(ellipse,rgba(155,40,248,0.18)_0%,transparent_72%)] blur-2xl"
          />

          {/* Title */}
          <div className="text-center">
            <h2 className="font-display text-xl font-extrabold tracking-[0.08em] text-white uppercase sm:text-2xl">
              Nuestro Proceso
            </h2>
          </div>

          {/* 5-step horizontal timeline */}
          <div className="mt-10 flex flex-wrap items-start justify-center gap-x-7 gap-y-9 md:flex-nowrap md:justify-between md:gap-2">
            {STEPS.map((step, index) => {
              const Icon = step.icon;
              return (
                <div
                  key={step.number}
                  className="flex items-center justify-center w-[132px] sm:w-[148px] md:w-auto md:flex-1"
                >
                  <div className="group flex flex-col items-center text-center">
                    {/* Glowing circle + top numbered badge */}
                    <div className="relative flex h-20 w-20 items-center justify-center rounded-full step-orb transition-transform duration-300 group-hover:scale-105 sm:h-[84px] sm:w-[84px]">
                      <span className="step-badge absolute -top-3 left-1/2 flex h-6 w-6 -translate-x-1/2 items-center justify-center rounded-full text-xs font-extrabold text-white">
                        {step.number}
                      </span>
                      <Icon
                        className="h-7 w-7 text-[#E2B8FF] transition-colors duration-300 group-hover:text-white"
                        strokeWidth={1.75}
                        style={{ filter: 'drop-shadow(0 0 8px rgba(212, 130, 255, 0.8))' }}
                      />
                    </div>

                    <p className="mt-4 text-xs font-semibold leading-snug text-[#DDD4F2] sm:text-sm">
                      {step.labelLine1}
                      <br />
                      {step.labelLine2}
                    </p>
                  </div>

                  {/* Connector arrow on md+ */}
                  {index < STEPS.length - 1 && (
                    <ChevronRight
                      aria-hidden="true"
                      className="hidden h-5 w-5 shrink-0 text-[#9B63D6]/70 md:block md:-mt-10 md:mx-1 lg:mx-2"
                    />
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
