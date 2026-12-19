import { Fragment, type CSSProperties } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { SERVICE_PILLARS, buildWhatsAppUrl } from '../data/brand';
import { HomeVisitIcon, ServiceLineArt, WhatsAppIcon } from './BrandIcons';
import { Reveal } from './Reveal';

const BEAM_TIMINGS: ReadonlyArray<{ duration: string; delay: string }> = [
  { duration: '7.5s', delay: '0s' },
  { duration: '8.6s', delay: '-2.4s' },
  { duration: '7.9s', delay: '-5.1s' },
  { duration: '9s', delay: '-3.7s' },
];

const HOME_VISIT_WHATSAPP_MESSAGE =
  'Olá! Gostaria de saber como funciona e agendar um atendimento domiciliar na Ótica Super Styllo.';

export function ServicesSection() {
  return (
    <section
      id="servicos"
      aria-labelledby="servicos-titulo"
      className="py-16 sm:py-22 lg:py-26 border-t border-[#E8E2D5] dark:border-[#1D4238] bg-[#FAF8F4] dark:bg-[#071713]"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <Reveal className="max-w-[58ch]">
          <h2
            id="servicos-titulo"
            className="font-serif text-[clamp(2rem,3.6vw,3.05rem)] font-semibold leading-[1.08] tracking-[-0.02em] text-[#06352C] dark:text-[#F5F1E8]"
          >
            O que oferecemos na Ótica Super Styllo
          </h2>
          <p className="mt-3.5 text-[0.98rem] sm:text-[1.05rem] leading-relaxed text-[#4B5B55] dark:text-[#B6C7C0]">
            Cuidado próximo, orientação transparente e variedade real para acompanhar cada fase da
            sua visão.
          </p>
        </Reveal>

        {/* Boutique Editorial 2x2 Primary Cards with Exclusive Pure-CSS Border Beam + Compact Home Visit Strip Between Rows */}
        <div className="mt-10 sm:mt-12 grid grid-cols-1 md:grid-cols-2 gap-5 lg:gap-6">
          {SERVICE_PILLARS.map((pillar, index) => {
            const beam = BEAM_TIMINGS[index % BEAM_TIMINGS.length];
            const beamStyle = {
              '--beam-duration': beam.duration,
              '--beam-delay': beam.delay,
            } as CSSProperties;

            return (
              <Fragment key={pillar.id}>
                {/* Compact Horizontal Home Visit Callout Positioned Cleanly Between 01/02 and 03/04 */}
                {index === 2 && (
                  <Reveal delayMs={76} className="md:col-span-2">
                    <div className="rounded-2xl bg-white dark:bg-[#0D241E] border border-[#C9A44C]/55 dark:border-[#D9B253]/45 px-5 py-3.5 sm:px-6 sm:py-4 shadow-[0_4px_20px_-4px_rgba(6,53,44,0.06)] dark:shadow-[0_8px_24px_-6px_rgba(0,0,0,0.34)] hover:border-[#B8923A]/75 dark:hover:border-[#D9B253]/65 transition-[border-color,background-color] duration-220 ease-[cubic-bezier(0.22,1,0.36,1)] flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
                      <div className="flex items-start sm:items-center gap-3 min-w-0">
                        <span className="mt-0.5 sm:mt-0 w-9 h-9 rounded-full border border-[#C9A44C]/40 dark:border-[#D9B253]/35 bg-[#FAF8F4] dark:bg-[#071713] flex items-center justify-center shrink-0">
                          <HomeVisitIcon className="w-5 h-5 shrink-0 text-[#B8923A] dark:text-[#D9B253]" />
                        </span>
                        <div className="min-w-0">
                          <h3 className="font-serif text-[1.22rem] sm:text-[1.32rem] font-semibold leading-tight tracking-[-0.015em] text-[#06352C] dark:text-[#F5F1E8]">
                            Atendimento Domiciliar
                          </h3>
                          <p className="mt-0.5 text-[0.86rem] sm:text-[0.9rem] leading-snug text-[#4B5B55] dark:text-[#B6C7C0]">
                            Também atendemos no conforto da sua casa, com agendamento prévio.
                          </p>
                        </div>
                      </div>

                      <a
                        href={buildWhatsAppUrl(HOME_VISIT_WHATSAPP_MESSAGE)}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="group inline-flex items-center gap-2 text-sm font-semibold text-[#B8923A] dark:text-[#D9B253] hover:text-[#06352C] dark:hover:text-[#F3DC96] active:scale-[0.98] transition-[transform,color] duration-220 ease-[cubic-bezier(0.22,1,0.36,1)] min-h-[44px] py-1 shrink-0 self-start sm:self-center"
                      >
                        <WhatsAppIcon className="w-4 h-4 shrink-0 text-[#06352C] dark:text-[#D9B253]" />
                        <span className="underline decoration-[#C9A44C]/75 dark:decoration-[#D9B253]/70 underline-offset-4 group-hover:decoration-[#06352C] dark:group-hover:decoration-[#F3DC96]">
                          Agendar em casa
                        </span>
                        <ArrowUpRight
                          className="w-4 h-4 shrink-0 text-[#B8923A] dark:text-[#D9B253] transition-transform duration-220 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                          aria-hidden="true"
                        />
                      </a>
                    </div>
                  </Reveal>
                )}

                <Reveal delayMs={index * 38} className="h-full">
                  <article className="relative h-full rounded-2xl bg-white dark:bg-[#0D241E] border border-[#E8E2D5] dark:border-[#1D4238] p-6 sm:p-8 lg:p-9 shadow-[0_4px_20px_-4px_rgba(6,53,44,0.06)] dark:shadow-[0_8px_28px_-6px_rgba(0,0,0,0.38)] hover:-translate-y-0.5 hover:border-[#C9A44C]/55 dark:hover:border-[#D9B253]/45 hover:shadow-[0_14px_30px_-10px_rgba(6,53,44,0.12)] dark:hover:shadow-[0_18px_36px_-10px_rgba(0,0,0,0.55)] transition-[transform,border-color,box-shadow,background-color] duration-250 ease-[cubic-bezier(0.22,1,0.36,1)] flex flex-col justify-between">
                    {/* Exclusive 1.5px Champagne Gold Border Beam (CSS-only, GPU 60fps) */}
                    <div aria-hidden="true" className="border-beam-ring">
                      <div className="border-beam-spinner" style={beamStyle} />
                    </div>

                    <div className="relative z-[1]">
                      <div className="flex items-center justify-between gap-4 pb-5 border-b border-[#E8E2D5]/80 dark:border-[#1D4238]">
                        <span className="font-serif text-xl font-semibold text-[#B8923A] dark:text-[#D9B253] tabular-nums">
                          {pillar.number}.
                        </span>
                        <div className="overflow-hidden pointer-events-none shrink-0 opacity-80">
                          <ServiceLineArt type={pillar.illustration} className="w-16 h-9" />
                        </div>
                      </div>

                      <h3 className="mt-6 font-serif text-[1.65rem] sm:text-[1.85rem] font-semibold leading-[1.12] tracking-[-0.02em] text-[#06352C] dark:text-[#F5F1E8]">
                        {pillar.title}
                      </h3>

                      <p className="mt-3 text-[0.95rem] leading-relaxed text-[#4B5B55] dark:text-[#B6C7C0] max-w-[54ch]">
                        {pillar.description}
                      </p>
                    </div>

                    <div className="relative z-[1] mt-7 pt-5 border-t border-[#E8E2D5]/70 dark:border-[#1D4238]">
                      <a
                        href={buildWhatsAppUrl(pillar.whatsappMessage)}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="group inline-flex items-center gap-2.5 text-sm font-semibold text-[#06352C] dark:text-[#F5F1E8] hover:text-[#0B4A3E] dark:hover:text-[#D9B253] active:scale-[0.98] transition-[transform,color] duration-220 ease-[cubic-bezier(0.22,1,0.36,1)] min-h-[48px] py-1"
                      >
                        <WhatsAppIcon className="w-4 h-4 shrink-0 text-[#06352C] dark:text-[#D9B253]" />
                        <span className="underline decoration-[#C9A44C]/70 dark:decoration-[#D9B253]/65 underline-offset-4 group-hover:decoration-[#06352C] dark:group-hover:decoration-[#D9B253]">
                          {pillar.ctaLabel}
                        </span>
                        <ArrowUpRight
                          className="w-4 h-4 shrink-0 text-[#B8923A] dark:text-[#D9B253] transition-transform duration-220 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                          aria-hidden="true"
                        />
                      </a>
                    </div>
                  </article>
                </Reveal>
              </Fragment>
            );
          })}
        </div>
      </div>
    </section>
  );
}
