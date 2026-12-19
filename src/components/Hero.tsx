import { useEffect, useState } from 'react';
import { ArrowDown } from 'lucide-react';
import { BRAND, buildWhatsAppUrl } from '../data/brand';
import { getStoreStatus } from '../utils/storeHours';
import { OpticalBlueprintArt, WhatsAppIcon } from './BrandIcons';

export function Hero() {
  const [logoError, setLogoError] = useState(false);
  const [storeStatus, setStoreStatus] = useState(() => getStoreStatus());

  useEffect(() => {
    const timer = setInterval(() => {
      setStoreStatus(getStoreStatus());
    }, 30000);
    return () => clearInterval(timer);
  }, []);

  const heroWhatsAppUrl = buildWhatsAppUrl(
    'Olá! Vim pelo site da Ótica Super Styllo e gostaria de agendar uma consulta em Cavaleiro.',
  );

  return (
    <section
      id="inicio"
      className="relative safe-hero-top pb-16 sm:pb-22 lg:pb-26 overflow-hidden"
    >
      {/* Subtle architectural vertical hairline accent on desktop */}
      <div
        aria-hidden="true"
        className="pointer-events-none hidden lg:block absolute inset-y-0 left-1/2 -translate-x-[580px] w-px bg-[#E8E2D5]/75 dark:bg-[#1D4238]/60"
      />

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Primary Editorial Copy & Conversion CTAs */}
          <div className="lg:col-span-7">
            <h1 className="font-serif text-[clamp(2.4rem,5.8vw,4.15rem)] font-semibold leading-[1.08] tracking-[-0.02em] text-[#06352C] dark:text-[#F5F1E8] max-w-[16ch]">
              Cuidamos da sua visão com carinho desde 2017.
            </h1>

            <p className="mt-5 text-[1rem] sm:text-[1.125rem] leading-relaxed text-[#4B5B55] dark:text-[#B6C7C0] max-w-[56ch]">
              Óculos de grau, óculos de sol, lentes de contato e consultas diariamente em Cavaleiro,
              Jaboatão dos Guararapes.
            </p>

            {/* Immediate Primary + Secondary Tactile CTAs */}
            <div className="mt-8 flex flex-col sm:flex-row sm:items-center gap-3.5 max-w-xl">
              <a
                href={heroWhatsAppUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="cta-shimmer flex items-center justify-center gap-2.5 w-full sm:w-auto px-6 py-3.5 rounded-xl bg-[#06352C] dark:bg-[#145943] border border-[#C9A44C]/35 dark:border-[#D9B253]/40 text-[#FAF8F4] text-[0.95rem] font-semibold text-center leading-snug box-border overflow-hidden hover:bg-[#0B4A3E] dark:hover:bg-[#196E53] active:scale-[0.98] transition-[transform,background-color,box-shadow] duration-220 ease-[cubic-bezier(0.22,1,0.36,1)] shadow-[0_8px_20px_-8px_rgba(6,53,44,0.35)] dark:shadow-[0_10px_24px_-8px_rgba(0,0,0,0.65)] min-h-[48px]"
              >
                <WhatsAppIcon className="w-5 h-5 shrink-0 relative z-10" />
                <span className="relative z-10">Agendar consulta no WhatsApp</span>
              </a>

              <a
                href="#vitrine"
                className="flex items-center justify-center gap-2.5 w-full sm:w-auto px-6 py-3.5 rounded-xl border border-[#06352C]/25 dark:border-[#1D4238] bg-white dark:bg-[#0D241E] text-[#06352C] dark:text-[#F5F1E8] text-[0.95rem] font-semibold text-center leading-snug box-border overflow-hidden hover:bg-[#06352C]/[0.04] dark:hover:bg-[#112F27] hover:border-[#C9A44C]/70 dark:hover:border-[#D9B253]/50 active:scale-[0.98] transition-[transform,background-color,border-color] duration-220 ease-[cubic-bezier(0.22,1,0.36,1)] min-h-[48px]"
              >
                <span>Ver armações em vídeo</span>
                <ArrowDown
                  className="w-4 h-4 shrink-0 text-[#B8923A] dark:text-[#D9B253]"
                  aria-hidden="true"
                />
              </a>
            </div>

            {/* Quiet unboxed institutional metadata line with live store status badge */}
            <div className="mt-8 pt-6 border-t border-[#E8E2D5] dark:border-[#1D4238] flex flex-wrap items-center gap-x-2.5 gap-y-2 text-[0.84rem] text-[#4B5B55] dark:text-[#B6C7C0]">
              <span className="font-medium text-[#182420] dark:text-[#F5F1E8]">
                Cavaleiro, Jaboatão – PE
              </span>

              {/* Live Store Status Pill Badge right beside location */}
              <span
                className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-medium leading-none border max-w-full ${
                  storeStatus.isOpen
                    ? 'bg-emerald-50 border-emerald-200 text-emerald-800 dark:bg-emerald-950/90 dark:border-emerald-500/40 dark:text-emerald-300'
                    : 'bg-red-50 border-red-200 text-red-800 dark:bg-red-950/90 dark:border-red-500/40 dark:text-red-300'
                }`}
              >
                <span
                  className="relative flex items-center justify-center w-2 h-2 shrink-0"
                  aria-hidden="true"
                >
                  {storeStatus.isOpen && (
                    <span className="status-soft-pulse absolute inset-0 rounded-full bg-emerald-500 dark:bg-emerald-400" />
                  )}
                  <span
                    className={`relative w-2 h-2 rounded-full ${
                      storeStatus.isOpen
                        ? 'bg-emerald-600 dark:bg-emerald-400'
                        : 'bg-red-600 dark:bg-red-400'
                    }`}
                  />
                </span>
                <span className="leading-snug">
                  {storeStatus.isOpen ? 'Aberto agora' : 'Fechado agora'} • {storeStatus.detailLabel}
                </span>
              </span>

              <span aria-hidden="true" className="text-[#C9A44C] dark:text-[#D9B253]">
                ·
              </span>
              <span>Rua Joaquim Tenório da Silva, 322</span>
              <span aria-hidden="true" className="text-[#C9A44C] dark:text-[#D9B253]">
                ·
              </span>
              <span>Consultas diariamente</span>
            </div>
          </div>

          {/* Editorial Emblem Composition with Bespoke SVG Line-Art */}
          <div className="lg:col-span-5">
            <div className="relative mx-auto max-w-[360px] lg:max-w-none bg-white dark:bg-[#0D241E] border border-[#E8E2D5] dark:border-[#1D4238] rounded-2xl p-6 sm:p-8 shadow-[0_4px_20px_-4px_rgba(6,53,44,0.06)] dark:shadow-[0_12px_32px_-8px_rgba(0,0,0,0.45)] overflow-hidden">
              {/* Architectural double inner border */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-3 rounded-xl border border-[#E8E2D5]/85 dark:border-[#1D4238]/90"
              />

              {/* Delicate champagne gold corner brackets */}
              <span
                aria-hidden="true"
                className="pointer-events-none absolute top-3 left-3 w-4 h-4 border-t border-l border-[#C9A44C] dark:border-[#D9B253]/75"
              />
              <span
                aria-hidden="true"
                className="pointer-events-none absolute top-3 right-3 w-4 h-4 border-t border-r border-[#C9A44C] dark:border-[#D9B253]/75"
              />
              <span
                aria-hidden="true"
                className="pointer-events-none absolute bottom-3 left-3 w-4 h-4 border-b border-l border-[#C9A44C] dark:border-[#D9B253]/75"
              />
              <span
                aria-hidden="true"
                className="pointer-events-none absolute bottom-3 right-3 w-4 h-4 border-b border-r border-[#C9A44C] dark:border-[#D9B253]/75"
              />

              {/* Inline SVG optical blueprint background */}
              <div className="relative aspect-square flex flex-col items-center justify-center overflow-hidden">
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 flex items-center justify-center overflow-hidden opacity-85"
                >
                  <OpticalBlueprintArt className="w-full h-full max-w-[360px]" />
                </div>

                {/* Breathing circular brand emblem (5s subtle float) with discreet golden Christmas halo */}
                <div className="relative z-10 -mt-8 animate-emblem-breathe">
                  <span
                    aria-hidden="true"
                    className="christmas-logo-halo pointer-events-none absolute -inset-3 rounded-full bg-[radial-gradient(circle,rgba(217,178,83,0.34)_0%,rgba(217,178,83,0.12)_52%,transparent_72%)] dark:bg-[radial-gradient(circle,rgba(217,178,83,0.42)_0%,rgba(217,178,83,0.14)_52%,transparent_72%)]"
                  />
                  <div className="relative w-36 h-36 sm:w-44 sm:h-44 rounded-full aspect-square bg-[#06352C] p-2 border-2 border-[#C9A44C]/80 dark:border-[#D9B253]/85 shadow-[0_0_24px_rgba(217,178,83,0.22),0_12px_28px_-12px_rgba(6,53,44,0.35)] dark:shadow-[0_0_28px_rgba(217,178,83,0.28),0_14px_32px_-10px_rgba(0,0,0,0.65)] flex items-center justify-center overflow-hidden">
                    {!logoError ? (
                      <img
                        src={BRAND.logoSrc}
                        alt="Emblema oficial da Ótica Super Styllo"
                        onError={() => setLogoError(true)}
                        className="w-full h-full rounded-full object-contain"
                        width={176}
                        height={176}
                      />
                    ) : (
                      <span className="font-serif text-3xl font-semibold text-[#C9A44C]">
                        Super Styllo
                      </span>
                    )}
                  </div>
                </div>
              </div>

              <div className="relative z-10 mt-1 pt-4 border-t border-[#E8E2D5] dark:border-[#1D4238] text-center">
                <p className="font-serif italic text-[1.18rem] text-[#06352C] dark:text-[#F5F1E8]">
                  “{BRAND.taglineLove}”
                </p>
                <p className="mt-1 text-xs text-[#4B5B55] dark:text-[#B6C7C0]">
                  Atendimento presencial em Cavaleiro e domiciliar · Desde {BRAND.foundedYear}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
