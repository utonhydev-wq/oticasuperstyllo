import { useState } from 'react';
import { MapPin } from 'lucide-react';
import { BRAND, buildWhatsAppUrl } from '../data/brand';
import { GoogleStarIcon, InstagramIcon, WhatsAppIcon } from './BrandIcons';

export function Footer() {
  const [logoError, setLogoError] = useState(false);

  const footerWhatsAppUrl = buildWhatsAppUrl(
    'Olá! Vim pelo site da Ótica Super Styllo e gostaria de atendimento.',
  );

  return (
    <footer className="relative bg-[#06352C] dark:bg-[#05120F] text-[#FAF8F4] border-t border-[#C9A44C]/35 dark:border-[#1D4238] pt-16 safe-footer-padding overflow-hidden">
      {/* Subtle top champagne gold architectural hairline */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-2 inset-x-0 h-px bg-[#C9A44C]/18 dark:bg-[#D9B253]/20"
      />

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-11 border-b border-[#C9A44C]/25">
          {/* Brand Summary */}
          <div className="md:col-span-5">
            <div className="flex items-center gap-3">
              <span className="w-12 h-12 rounded-full aspect-square bg-[#06352C] p-1 border border-[#C9A44C]/65 flex items-center justify-center shrink-0 overflow-hidden">
                {!logoError ? (
                  <img
                    src={BRAND.logoSrc}
                    alt="Logo Ótica Super Styllo"
                    onError={() => setLogoError(true)}
                    className="w-full h-full rounded-full object-contain"
                    width={48}
                    height={48}
                  />
                ) : (
                  <span className="font-serif text-base font-semibold text-[#C9A44C]">SS</span>
                )}
              </span>
              <div>
                <p className="font-serif text-2xl font-semibold leading-none tracking-[-0.02em] text-[#FAF8F4]">
                  {BRAND.name}
                </p>
                <p className="mt-1 text-xs text-[#C9A44C]">{BRAND.taglineCare}</p>
              </div>
            </div>

            <p className="mt-4 text-sm leading-relaxed text-[#FAF8F4]/80 max-w-[38ch]">
              Desde {BRAND.foundedYear} cuidando da sua visão em Cavaleiro com óculos de grau,
              óculos de sol, lentes de contato e consultas diariamente.
            </p>
          </div>

          {/* Address */}
          <div className="md:col-span-4">
            <h3 className="font-serif text-lg font-semibold text-[#FAF8F4]">Endereço</h3>
            <address className="not-italic mt-3 text-sm leading-relaxed text-[#FAF8F4]/80">
              Rua Joaquim Tenório da Silva, 322
              <br />
              Cavaleiro, Jaboatão dos Guararapes – PE
              <br />
              {BRAND.cep}
            </address>
            <a
              href={BRAND.googleMapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-3 inline-flex items-center gap-2.5 text-sm text-[#FAF8F4]/90 hover:text-[#C9A44C] transition-colors duration-150 py-1 min-h-[40px]"
            >
              <MapPin className="w-4 h-4 shrink-0 text-[#C9A44C]" aria-hidden="true" />
              <span>Abrir no Google Maps</span>
            </a>
            <p className="mt-2 text-xs text-[#C9A44C]">
              Consultas diariamente — confirme os horários no WhatsApp.
            </p>
          </div>

          {/* Direct Channels with symmetric vertical alignment */}
          <div className="md:col-span-3">
            <h3 className="font-serif text-lg font-semibold text-[#FAF8F4]">Contato</h3>
            <ul className="mt-3 space-y-2 text-sm text-[#FAF8F4]/90">
              <li>
                <a
                  href={footerWhatsAppUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2.5 hover:text-[#C9A44C] transition-colors duration-150 py-1 min-h-[40px]"
                >
                  <WhatsAppIcon className="w-4 h-4 shrink-0 text-[#C9A44C]" />
                  <span className="tabular-nums">{BRAND.whatsappDisplay}</span>
                </a>
              </li>
              <li>
                <a
                  href={BRAND.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2.5 hover:text-[#C9A44C] transition-colors duration-150 py-1 min-h-[40px]"
                >
                  <InstagramIcon className="w-4 h-4 shrink-0 text-[#C9A44C]" />
                  <span>{BRAND.instagramHandle}</span>
                </a>
              </li>
              <li>
                <a
                  href={BRAND.googleReviewUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2.5 hover:text-[#C9A44C] transition-colors duration-150 py-1 min-h-[40px]"
                >
                  <GoogleStarIcon className="w-4 h-4 shrink-0 text-[#C9A44C]" />
                  <span>Avaliar a Ótica no Google</span>
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2 text-xs text-[#FAF8F4]/68">
          <p>
            © {new Date().getFullYear()} {BRAND.name}. Todos os direitos reservados.
          </p>
          <p>Cavaleiro · Jaboatão dos Guararapes – PE</p>
        </div>
      </div>
    </footer>
  );
}
