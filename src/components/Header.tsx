import { useEffect, useRef, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { BRAND, buildWhatsAppUrl } from '../data/brand';
import { getStoreStatus } from '../utils/storeHours';
import { WhatsAppIcon } from './BrandIcons';

const NAV_ITEMS = [
  { label: 'Serviços', href: '#servicos' },
  { label: 'Vitrine em Vídeo', href: '#vitrine' },
  { label: 'Localização', href: '#localizacao' },
] as const;

export function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [logoError, setLogoError] = useState(false);
  const [storeStatus, setStoreStatus] = useState(() => getStoreStatus());
  const progressBarRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const timer = setInterval(() => {
      setStoreStatus(getStoreStatus());
    }, 30000);
    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    let rafId = 0;

    const updateProgress = () => {
      rafId = 0;
      const y = window.scrollY;
      setScrolled((prev) => {
        const next = y > 10;
        return prev === next ? prev : next;
      });

      const bar = progressBarRef.current;
      if (!bar) return;

      const docEl = document.documentElement;
      const scrollable = docEl.scrollHeight - window.innerHeight;
      const ratio = scrollable > 0 ? Math.min(Math.max(y / scrollable, 0), 1) : 0;
      bar.style.transform = `scaleX(${ratio})`;
    };

    const handleScroll = () => {
      if (rafId === 0) {
        rafId = window.requestAnimationFrame(updateProgress);
      }
    };

    updateProgress();
    window.addEventListener('scroll', handleScroll, { passive: true });
    window.addEventListener('resize', handleScroll, { passive: true });

    return () => {
      if (rafId !== 0) window.cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('resize', handleScroll);
    };
  }, []);

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setMenuOpen(false);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  const headerWhatsAppUrl = buildWhatsAppUrl(
    'Olá! Vim pelo site da Ótica Super Styllo e gostaria de agendar uma consulta ou conhecer as armações.',
  );

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 safe-top-header bg-[#FAF8F4]/98 border-b transition-[box-shadow,border-color] duration-250 ease-[cubic-bezier(0.22,1,0.36,1)] ${
        scrolled
          ? 'border-[#E8E2D5] shadow-[0_6px_24px_-12px_rgba(6,53,44,0.14)]'
          : 'border-[#E8E2D5]/80 shadow-none'
      }`}
    >
      {/* 2px Champagne Gold reading progress bar (GPU transform only) */}
      <div
        aria-hidden="true"
        className="fixed top-0 left-0 right-0 h-[2px] z-50 pointer-events-none bg-transparent"
      >
        <div
          ref={progressBarRef}
          className="h-full w-full origin-left bg-[#C9A44C]"
          style={{ transform: 'scaleX(0)' }}
        />
      </div>

      <div className="max-w-6xl mx-auto px-2.5 sm:px-6 lg:px-8 h-[70px] flex items-center justify-between gap-1.5 sm:gap-3 lg:gap-8">
        {/* Zone 1: Brand Emblem + Complete Name (never truncated) */}
        <a
          href="#inicio"
          className="flex items-center gap-2 sm:gap-3 shrink-0 group focus-visible:rounded-lg min-h-[44px]"
          aria-label="Ótica Super Styllo — Início"
        >
          <span className="w-9 h-9 sm:w-10 sm:h-10 rounded-full aspect-square bg-[#06352C] p-1 border border-[#C9A44C]/55 flex items-center justify-center shrink-0 overflow-hidden">
            {!logoError ? (
              <img
                src={BRAND.logoSrc}
                alt="Logo Ótica Super Styllo"
                onError={() => setLogoError(true)}
                className="w-full h-full rounded-full object-contain"
                width={40}
                height={40}
              />
            ) : (
              <span className="font-serif text-sm font-semibold text-[#C9A44C]">SS</span>
            )}
          </span>

          <span className="font-serif text-[1.1rem] min-[390px]:text-[1.18rem] sm:text-2xl font-semibold tracking-[-0.02em] text-[#06352C] leading-none whitespace-nowrap shrink-0">
            {BRAND.name}
          </span>
        </a>

        {/* Centered Live Status Badge in Header's free space */}
        <div className="flex-1 flex justify-center px-1 sm:px-2 shrink-0">
          <span
            className={`inline-flex items-center gap-2 rounded-full px-3 min-[390px]:px-4 py-1.5 min-[390px]:py-2 text-sm sm:text-[15px] font-semibold leading-none border transition-[opacity,transform,background-color,border-color] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] shadow-sm ${
              storeStatus.isOpen
                ? 'bg-emerald-50 border-emerald-300 text-emerald-900'
                : 'bg-red-50 border-red-300 text-red-900'
            }`}
          >
            <span className="relative flex items-center justify-center w-2.5 h-2.5 shrink-0" aria-hidden="true">
              {storeStatus.isOpen && (
                <span className="status-soft-pulse absolute inset-0 rounded-full bg-emerald-500" />
              )}
              <span
                className={`relative w-2.5 h-2.5 rounded-full ${
                  storeStatus.isOpen ? 'bg-emerald-600' : 'bg-red-600'
                }`}
              />
            </span>
            <span>{storeStatus.isOpen ? 'Aberto' : 'Fechado'}</span>
          </span>
        </div>

        {/* Zone 2: Clean Desktop Navigation with sliding gold underline */}
        <nav
          aria-label="Navegação principal"
          className="hidden md:flex items-center gap-7 lg:gap-9 text-sm font-medium text-[#4B5B55] shrink-0"
        >
          {NAV_ITEMS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="nav-editorial-link hover:text-[#06352C] transition-colors duration-220 ease-[cubic-bezier(0.22,1,0.36,1)] whitespace-nowrap shrink-0 py-1"
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: Desktop Primary Action + Mobile Menu Trigger */}
        <div className="flex items-center gap-2 shrink-0">
          <a
            href={headerWhatsAppUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden md:inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-[#06352C] border border-[#C9A44C]/30 text-[#FAF8F4] text-sm font-medium hover:bg-[#0B4A3E] active:scale-[0.98] transition-[transform,background-color,border-color] duration-220 ease-[cubic-bezier(0.22,1,0.36,1)] whitespace-nowrap shrink-0 cta-shimmer min-h-[44px]"
          >
            <WhatsAppIcon className="w-4 h-4 shrink-0 relative z-10" />
            <span className="relative z-10">WhatsApp</span>
          </a>

          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-expanded={menuOpen}
            aria-controls="mobile-navigation"
            aria-label={menuOpen ? 'Fechar menu de navegação' : 'Abrir menu de navegação'}
            className="md:hidden inline-flex items-center justify-center w-11 h-11 rounded-xl border border-[#E8E2D5] bg-white text-[#06352C] hover:border-[#C9A44C] active:scale-[0.97] transition-[transform,border-color,background-color] duration-220 ease-[cubic-bezier(0.22,1,0.36,1)] shrink-0"
          >
            {menuOpen ? (
              <X className="w-5 h-5" aria-hidden="true" />
            ) : (
              <Menu className="w-5 h-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {/* Smooth Accessible Mobile Drawer (opacity + translateY + scale, GPU-only, safe-area aware) */}
      <div
        id="mobile-navigation"
        aria-hidden={!menuOpen}
        className={`md:hidden fixed safe-top-drawer inset-x-0 z-50 origin-top border-b border-[#E8E2D5] bg-[#FAF8F4] px-4 pt-3 pb-5 shadow-[0_14px_30px_-10px_rgba(6,53,44,0.12)] transition-[opacity,transform] duration-250 ease-[cubic-bezier(0.22,1,0.36,1)] ${
          menuOpen
            ? 'opacity-100 translate-y-0 scale-100 pointer-events-auto'
            : 'opacity-0 -translate-y-2 scale-[0.98] pointer-events-none'
        }`}
      >
        <nav aria-label="Menu mobile" className="flex flex-col divide-y divide-[#E8E2D5]">
          {NAV_ITEMS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              tabIndex={menuOpen ? 0 : -1}
              onClick={() => setMenuOpen(false)}
              className="py-3.5 text-base font-medium text-[#182420] hover:text-[#06352C] flex items-center justify-between min-h-[48px] transition-colors duration-220 ease-[cubic-bezier(0.22,1,0.36,1)]"
            >
              <span>{item.label}</span>
              <span aria-hidden="true" className="text-[#C9A44C] text-sm">
                →
              </span>
            </a>
          ))}
        </nav>

        <div className="pt-4">
          <a
            href={headerWhatsAppUrl}
            target="_blank"
            rel="noopener noreferrer"
            tabIndex={menuOpen ? 0 : -1}
            onClick={() => setMenuOpen(false)}
            className="cta-shimmer flex items-center justify-center gap-2.5 w-full px-5 py-3.5 rounded-xl bg-[#06352C] border border-[#C9A44C]/35 text-[#FAF8F4] text-sm font-semibold text-center leading-snug box-border overflow-hidden hover:bg-[#0B4A3E] active:scale-[0.98] transition-[transform,background-color] duration-220 ease-[cubic-bezier(0.22,1,0.36,1)] min-h-[48px]"
          >
            <WhatsAppIcon className="w-5 h-5 shrink-0 relative z-10" />
            <span className="relative z-10">Agendar consulta no WhatsApp</span>
          </a>
        </div>
      </div>
    </header>
  );
}
