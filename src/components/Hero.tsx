import { Rocket, Calendar, Sparkles } from 'lucide-react';
import { BRAND_CONFIG } from '../config/brand';

function PalmSilhouettes() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 420 340"
      fill="none"
      className="pointer-events-none absolute -right-10 -top-4 h-[320px] w-[390px] sm:h-[380px] sm:w-[460px] opacity-40 select-none"
    >
      {/* Subtle tropical silhouette fronds echoing the neon sunset atmosphere */}
      <g fill="#0A0418">
        {/* Right tall palm */}
        <path d="M372 335 C365 255 352 188 338 122 L346 121 C364 185 377 254 384 335 Z" />
        <path d="M342 122 C310 92 276 86 244 102 C275 100 307 109 336 130 Z" />
        <path d="M343 120 C318 76 286 54 252 54 C284 67 312 89 338 126 Z" />
        <path d="M344 120 C346 74 366 44 398 30 C376 54 362 84 350 123 Z" />
        <path d="M346 122 C378 96 404 94 426 108 C398 108 372 114 348 131 Z" />
        <path d="M344 125 C376 126 398 144 416 172 C392 152 368 139 342 134 Z" />
        <path d="M339 126 C308 128 282 146 264 176 C288 156 314 142 340 135 Z" />

        {/* Far-right lower palm */}
        <path d="M402 335 C398 278 394 230 390 185 L396 184 C403 228 408 278 412 335 Z" />
        <path d="M393 185 C364 166 338 164 316 178 C342 176 366 181 390 192 Z" />
        <path d="M394 184 C374 150 352 134 328 136 C352 146 372 162 392 189 Z" />
        <path d="M395 186 C406 156 420 142 434 136 C420 154 410 170 400 191 Z" />

        {/* Left distant palm behind orb */}
        <path d="M58 320 C68 260 80 210 92 164 L98 166 C87 212 77 262 68 320 Z" />
        <path d="M95 165 C66 146 38 146 14 162 C41 159 68 163 92 174 Z" />
        <path d="M96 164 C78 130 56 112 30 112 C56 122 76 140 93 169 Z" />
        <path d="M97 165 C124 140 152 134 176 146 C150 146 124 154 99 173 Z" />
      </g>
    </svg>
  );
}

export function Hero() {
  return (
    <section
      id="inicio"
      className="relative overflow-hidden pt-6 pb-12 sm:pt-10 sm:pb-16 lg:pt-12 lg:pb-20"
    >
      {/* Ambient hero neon sunset glows */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 right-[-6%] h-[420px] w-[420px] sm:h-[540px] sm:w-[540px] rounded-full bg-[radial-gradient(circle,rgba(236,24,146,0.34)_0%,rgba(126,30,244,0.24)_42%,transparent_72%)] blur-2xl animate-pulse-glow"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-16 left-[-10%] h-[320px] w-[320px] rounded-full bg-[radial-gradient(circle,rgba(110,28,242,0.22)_0%,transparent_70%)] blur-3xl"
      />

      <div className="relative mx-auto max-w-6xl px-5 sm:px-8">
        <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-10">
          {/* Left Copy Column */}
          <div className="relative z-10 order-1 lg:col-span-7">
            {/* Premium badge */}
            <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-[#B04EFF]/35 bg-[#190B33]/85 px-4 py-1.5 shadow-[0_0_24px_rgba(164,52,255,0.22)] backdrop-blur-md">
              <Sparkles className="h-3.5 w-3.5 text-[#F02AA1]" />
              <span className="text-[11px] font-bold tracking-[0.14em] text-[#E9DDFB] uppercase">
                {BRAND_CONFIG.tagline}
              </span>
            </div>

            {/* Headline */}
            <h1 className="font-display text-[2.45rem] leading-[1.05] font-extrabold tracking-[-0.02em] text-white sm:text-[3.35rem] lg:text-[3.85rem]">
              Transformamos
              <br />
              marcas en
              <br />
              <span className="text-brand-gradient drop-shadow-[0_0_28px_rgba(236,24,146,0.32)]">
                líderes digitales.
              </span>
            </h1>

            {/* Subtitle */}
            <p className="mt-5 max-w-lg text-[15px] leading-relaxed text-[#C9C0DE] sm:text-lg">
              Creamos campañas publicitarias que generan resultados reales y conectan con tu
              audiencia.
            </p>

            {/* Primary & Secondary CTAs */}
            <div className="mt-8 flex flex-col gap-3.5 sm:flex-row sm:items-center">
              <a
                href={BRAND_CONFIG.proposalHref}
                className="btn-primary-gradient inline-flex items-center justify-center gap-2.5 rounded-xl px-7 py-4 text-[15px] font-bold text-white sm:min-w-[228px]"
              >
                <Rocket className="h-4 w-4 shrink-0" />
                <span>Solicitar propuesta</span>
              </a>

              <a
                href={BRAND_CONFIG.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-secondary-glass inline-flex items-center justify-center gap-2.5 rounded-xl px-7 py-4 text-[15px] font-semibold text-white sm:min-w-[216px]"
              >
                <Calendar className="h-4 w-4 shrink-0 text-[#E5D6FF]" />
                <span>Agendar reunión</span>
              </a>
            </div>
          </div>

          {/* Right Visual Orb Column */}
          <div className="relative order-2 flex items-center justify-center lg:col-span-5">
            <PalmSilhouettes />

            {/* Multi-layer neon sunset halo behind orb */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute h-[250px] w-[250px] sm:h-[340px] sm:w-[340px] rounded-full bg-[radial-gradient(circle,rgba(240,36,154,0.45)_0%,rgba(122,30,244,0.38)_48%,transparent_74%)] blur-2xl"
            />

            {/* Floating Official Logo / Mascot Container */}
            <div className="relative z-10 animate-float-slow">
              <div className="relative flex w-[300px] sm:w-[390px] lg:w-[450px] items-center justify-center">
                <img
                  src={BRAND_CONFIG.heroMascotSrc}
                  alt={`${BRAND_CONFIG.fullName} - Identidad visual`}
                  className="h-auto w-full object-contain select-none"
                  style={{
                    filter:
                      'drop-shadow(0 0 28px rgba(236, 24, 146, 0.45)) drop-shadow(0 12px 34px rgba(122, 30, 244, 0.4))',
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
