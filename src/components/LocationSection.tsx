import { useEffect, useState } from 'react';
import { ExternalLink, MapPin, Clock } from 'lucide-react';
import { BRAND, buildWhatsAppUrl } from '../data/brand';
import { getStoreStatus } from '../utils/storeHours';
import { GoogleStarIcon, InstagramIcon, WhatsAppIcon } from './BrandIcons';
import { Reveal } from './Reveal';

export function LocationSection() {
  const [storeStatus, setStoreStatus] = useState(() => getStoreStatus());

  useEffect(() => {
    const timer = setInterval(() => {
      setStoreStatus(getStoreStatus());
    }, 30000);
    return () => clearInterval(timer);
  }, []);

  const visitWhatsAppUrl = buildWhatsAppUrl(
    'Olá! Gostaria de confirmar os horários disponíveis e visitar a Ótica Super Styllo em Cavaleiro.',
  );

  return (
    <section
      id="localizacao"
      aria-labelledby="localizacao-titulo"
      className="py-16 sm:py-22 lg:py-26 bg-[#FAF8F4]"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 lg:gap-10 items-stretch">
          {/* Address, Truthful Scheduling Note, and Direct Channels */}
          <Reveal className="lg:col-span-5 flex flex-col justify-between bg-white border border-[#E8E2D5] rounded-2xl p-6 sm:p-8 shadow-[0_4px_20px_-4px_rgba(6,53,44,0.06)]">
            <div>
              <h2
                id="localizacao-titulo"
                className="font-serif text-[clamp(1.95rem,3.4vw,2.75rem)] font-semibold leading-[1.08] tracking-[-0.02em] text-[#06352C]"
              >
                Visite nossa ótica em Cavaleiro
              </h2>

              {/* Live Store Status Badge */}
              <div
                className={`mt-4 inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border text-xs font-medium max-w-full ${
                  storeStatus.isOpen
                    ? 'bg-emerald-50 border-emerald-200 text-emerald-900'
                    : 'bg-red-50 border-red-200 text-red-900'
                }`}
              >
                <span className="relative flex items-center justify-center w-2 h-2 shrink-0" aria-hidden="true">
                  {storeStatus.isOpen && (
                    <span className="status-soft-pulse absolute inset-0 rounded-full bg-emerald-500" />
                  )}
                  <span
                    className={`relative w-2 h-2 rounded-full ${
                      storeStatus.isOpen ? 'bg-emerald-600' : 'bg-red-600'
                    }`}
                  />
                </span>
                <span className="font-semibold leading-snug">
                  {storeStatus.statusLabel} • {storeStatus.detailLabel}
                </span>
              </div>

              <div className="mt-7 pt-6 border-t border-[#E8E2D5] space-y-5">
                <div className="flex items-start gap-3">
                  <MapPin
                    className="w-5 h-5 shrink-0 text-[#B8923A] mt-0.5"
                    aria-hidden="true"
                  />
                  <div>
                    <p className="text-xs font-medium text-[#4B5B55]">Endereço</p>
                    <address className="not-italic mt-1 text-[0.95rem] font-medium leading-relaxed text-[#182420]">
                      Rua Joaquim Tenório da Silva, 322
                      <br />
                      Cavaleiro, Jaboatão dos Guararapes – PE
                      <br />
                      {BRAND.cep}
                    </address>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Clock
                    className="w-5 h-5 shrink-0 text-[#B8923A] mt-0.5"
                    aria-hidden="true"
                  />
                  <div>
                    <p className="text-xs font-medium text-[#4B5B55]">Horário de Funcionamento</p>
                    <div className="mt-1 space-y-1 text-sm text-[#182420]">
                      <div className="flex items-center justify-between gap-4">
                        <span className={storeStatus.currentDayName.includes('Segunda') || storeStatus.currentDayName.includes('Terça') || storeStatus.currentDayName.includes('Quarta') || storeStatus.currentDayName.includes('Quinta') || storeStatus.currentDayName.includes('Sexta') ? 'font-semibold text-[#06352C]' : ''}>
                          Segunda a Sexta:
                        </span>
                        <span className="tabular-nums">08:00 – 17:00</span>
                      </div>
                      <div className="flex items-center justify-between gap-4">
                        <span className={storeStatus.currentDayName === 'Sábado' ? 'font-semibold text-[#06352C]' : ''}>
                          Sábado:
                        </span>
                        <span className="tabular-nums">08:00 – 15:00</span>
                      </div>
                      <div className="flex items-center justify-between gap-4">
                        <span className={storeStatus.currentDayName === 'Domingo' ? 'font-semibold text-[#06352C]' : ''}>
                          Domingo:
                        </span>
                        <span>Fechado</span>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <WhatsAppIcon className="w-5 h-5 shrink-0 text-[#06352C] mt-0.5" />
                  <div>
                    <p className="text-xs font-medium text-[#4B5B55]">WhatsApp oficial</p>
                    <a
                      href={visitWhatsAppUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-0.5 inline-block text-[0.98rem] font-semibold text-[#06352C] hover:underline decoration-[#C9A44C] underline-offset-4 tabular-nums"
                    >
                      {BRAND.whatsappDisplay}
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <InstagramIcon className="w-5 h-5 shrink-0 text-[#06352C] mt-0.5" />
                  <div>
                    <p className="text-xs font-medium text-[#4B5B55]">Instagram oficial</p>
                    <a
                      href={BRAND.instagramUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-0.5 inline-block text-[0.98rem] font-semibold text-[#06352C] hover:underline decoration-[#C9A44C] underline-offset-4"
                    >
                      {BRAND.instagramHandle}
                    </a>
                  </div>
                </div>
              </div>
            </div>

            {/* Tactile Action Buttons */}
            <div className="mt-8 pt-6 border-t border-[#E8E2D5] flex flex-col gap-3">
              <a
                href={visitWhatsAppUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="cta-shimmer flex items-center justify-center gap-2.5 w-full px-5 py-3.5 rounded-xl bg-[#06352C] border border-[#C9A44C]/35 text-[#FAF8F4] text-sm font-semibold text-center leading-snug box-border overflow-hidden hover:bg-[#0B4A3E] active:scale-[0.98] transition-[transform,background-color] duration-150 min-h-[48px]"
              >
                <WhatsAppIcon className="w-4 h-4 shrink-0 relative z-10" />
                <span className="relative z-10">Falar no WhatsApp</span>
              </a>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <a
                  href={BRAND.googleMapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center gap-2.5 w-full px-5 py-3.5 rounded-xl border border-[#06352C]/20 bg-[#FAF8F4] text-[#06352C] text-sm font-semibold text-center leading-snug box-border overflow-hidden hover:bg-[#06352C]/[0.04] hover:border-[#C9A44C]/70 active:scale-[0.98] transition-[transform,background-color,border-color] duration-150 min-h-[48px]"
                >
                  <ExternalLink className="w-4 h-4 shrink-0 text-[#B8923A]" aria-hidden="true" />
                  <span>Abrir no Google Maps</span>
                </a>

                <a
                  href={BRAND.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center gap-2.5 w-full px-5 py-3.5 rounded-xl border border-[#06352C]/20 bg-[#FAF8F4] text-[#06352C] text-sm font-semibold text-center leading-snug box-border overflow-hidden hover:bg-[#06352C]/[0.04] hover:border-[#C9A44C]/70 active:scale-[0.98] transition-[transform,background-color,border-color] duration-150 min-h-[48px]"
                >
                  <InstagramIcon className="w-4 h-4 shrink-0 text-[#06352C]" />
                  <span>Instagram</span>
                </a>
              </div>

              {/* Discreet Official Google Review Invite */}
              <div className="mt-2 pt-5 border-t border-[#E8E2D5]/80">
                <p className="text-xs leading-relaxed text-[#4B5B55] mb-3">
                  Já visitou a Ótica Super Styllo? Compartilhe sua experiência e ajude outros
                  clientes de Cavaleiro.
                </p>
                <a
                  href={BRAND.googleReviewUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center gap-2.5 w-full px-5 py-3.5 rounded-xl border border-[#C9A44C]/65 bg-[#FAF8F4] text-[#06352C] text-sm font-semibold text-center leading-snug box-border overflow-hidden hover:border-[#B8923A] hover:bg-[#F4F0E7] active:scale-[0.98] transition-[transform,background-color,border-color] duration-150 min-h-[48px]"
                >
                  <GoogleStarIcon className="w-4 h-4 shrink-0 text-[#B8923A]" />
                  <span>Avaliar a Ótica no Google</span>
                </a>
              </div>
            </div>
          </Reveal>

          {/* Lazy-Loaded Embedded Google Map */}
          <Reveal
            delayMs={45}
            className="lg:col-span-7 rounded-2xl border border-[#E8E2D5] bg-white shadow-[0_4px_20px_-4px_rgba(6,53,44,0.06)] overflow-hidden min-h-[340px] sm:min-h-[420px] lg:min-h-full flex flex-col"
          >
            <iframe
              title="Localização da Ótica Super Styllo — Rua Joaquim Tenório da Silva, 322, Cavaleiro, Jaboatão dos Guararapes – PE"
              src={BRAND.googleMapsEmbedUrl}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="w-full flex-1 min-h-[340px] sm:min-h-[420px] border-0"
              allowFullScreen
            />
          </Reveal>
        </div>
      </div>
    </section>
  );
}
