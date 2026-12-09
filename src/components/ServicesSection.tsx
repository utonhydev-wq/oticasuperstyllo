import { ArrowUpRight } from 'lucide-react';
import { SERVICE_PILLARS, buildWhatsAppUrl } from '../data/brand';
import { ServiceLineArt, WhatsAppIcon } from './BrandIcons';
import { Reveal } from './Reveal';

export function ServicesSection() {
  return (
    <section
      id="servicos"
      aria-labelledby="servicos-titulo"
      className="py-16 sm:py-22 lg:py-26 border-t border-[#E8E2D5] bg-[#FAF8F4]"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <Reveal className="max-w-[58ch]">
          <h2
            id="servicos-titulo"
            className="font-serif text-[clamp(2rem,3.6vw,3.05rem)] font-semibold leading-[1.08] tracking-[-0.02em] text-[#06352C]"
          >
            O que oferecemos na Ótica Super Styllo
          </h2>
          <p className="mt-3.5 text-[0.98rem] sm:text-[1.05rem] leading-relaxed text-[#4B5B55]">
            Cuidado próximo, orientação transparente e variedade real para acompanhar cada fase da
            sua visão.
          </p>
        </Reveal>

        {/* Boutique Editorial 2x2 Cards with Stratified Shadow, Hairline Borders, and Gentle Lift */}
        <div className="mt-10 sm:mt-12 grid grid-cols-1 md:grid-cols-2 gap-5 lg:gap-6">
          {SERVICE_PILLARS.map((pillar, index) => (
            <Reveal key={pillar.id} delayMs={index * 45} className="h-full">
              <article className="h-full rounded-2xl bg-white border border-[#E8E2D5] p-6 sm:p-8 lg:p-9 shadow-[0_4px_20px_-4px_rgba(6,53,44,0.06)] hover:-translate-y-1 hover:border-[#C9A44C]/55 hover:shadow-[0_14px_30px_-10px_rgba(6,53,44,0.12)] transition-[transform,border-color,box-shadow] duration-200 flex flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between gap-4 pb-5 border-b border-[#E8E2D5]/80">
                    <span className="font-serif text-xl font-semibold text-[#B8923A] tabular-nums">
                      {pillar.number}.
                    </span>
                    <div className="overflow-hidden pointer-events-none shrink-0 opacity-80">
                      <ServiceLineArt type={pillar.illustration} className="w-16 h-9" />
                    </div>
                  </div>

                  <h3 className="mt-6 font-serif text-[1.65rem] sm:text-[1.85rem] font-semibold leading-[1.12] tracking-[-0.02em] text-[#06352C]">
                    {pillar.title}
                  </h3>

                  <p className="mt-3 text-[0.95rem] leading-relaxed text-[#4B5B55] max-w-[54ch]">
                    {pillar.description}
                  </p>
                </div>

                <div className="mt-7 pt-5 border-t border-[#E8E2D5]/70">
                  <a
                    href={buildWhatsAppUrl(pillar.whatsappMessage)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group inline-flex items-center gap-2.5 text-sm font-semibold text-[#06352C] hover:text-[#0B4A3E] active:scale-[0.98] transition-[transform,color] duration-150 min-h-[48px] py-1"
                  >
                    <WhatsAppIcon className="w-4 h-4 shrink-0 text-[#06352C]" />
                    <span className="underline decoration-[#C9A44C]/70 underline-offset-4 group-hover:decoration-[#06352C]">
                      {pillar.ctaLabel}
                    </span>
                    <ArrowUpRight
                      className="w-4 h-4 shrink-0 text-[#B8923A] transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                      aria-hidden="true"
                    />
                  </a>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
