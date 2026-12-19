import { useState } from 'react';
import { ArrowUpRight, MapPin } from 'lucide-react';
import { BRAND, buildWhatsAppUrl } from '../data/brand';
import { WhatsAppIcon } from './BrandIcons';
import { Reveal } from './Reveal';

interface FaqItem {
  id: string;
  question: string;
  answer: string;
  link?: {
    label: string;
    href: string;
    kind: 'whatsapp' | 'maps';
  };
}

const FAQ_ITEMS: ReadonlyArray<FaqItem> = [
  {
    id: 'agendar-consulta',
    question: 'Como faço para agendar uma consulta ou exame de vista?',
    answer:
      'Realizamos consultas diariamente na nossa loja em Cavaleiro. Para confirmar os horários disponíveis no dia que for melhor para você e reservar seu atendimento, basta enviar uma mensagem diretamente para a nossa equipe no WhatsApp.',
    link: {
      label: 'Confirmar horários no WhatsApp',
      href: buildWhatsAppUrl(
        'Olá! Vi as Dúvidas Frequentes no site da Ótica Super Styllo e gostaria de confirmar os horários disponíveis para consulta.',
      ),
      kind: 'whatsapp',
    },
  },
  {
    id: 'atendimento-domiciliar',
    question: 'Vocês fazem atendimento domiciliar?',
    answer:
      'Sim! Além do atendimento presencial na nossa loja em Cavaleiro, também oferecemos atendimento domiciliar com agendamento prévio. Basta chamar no WhatsApp para combinarmos o melhor dia, horário e confirmar a disponibilidade para o seu endereço.',
    link: {
      label: 'Agendar atendimento em casa no WhatsApp',
      href: buildWhatsAppUrl(
        'Olá! Gostaria de saber como funciona e agendar um atendimento domiciliar na Ótica Super Styllo.',
      ),
      kind: 'whatsapp',
    },
  },
  {
    id: 'armacoes-e-lentes',
    question: 'Quais tipos de armações e lentes encontro na loja?',
    answer:
      'Trabalhamos com óculos de grau em metal leve (dourado, rosé e grafite), linha Retrô 100% acetato Super Styllo (Preta, Tartaruga, Animal Print e Rosê Translúcido), modelos gatinho, geométricos, quadrados e bicolores, além de óculos de sol e lentes de contato com orientação da nossa equipe.',
    link: {
      label: 'Consultar modelos disponíveis no WhatsApp',
      href: buildWhatsAppUrl(
        'Olá! Gostaria de conhecer os modelos de armações e lentes disponíveis na Ótica Super Styllo.',
      ),
      kind: 'whatsapp',
    },
  },
  {
    id: 'horarios-funcionamento',
    question: 'Qual é o horário de funcionamento da Ótica Super Styllo?',
    answer:
      'Atendemos presencialmente de segunda a sexta-feira das 08:00 às 17:00 e aos sábados das 08:00 às 15:00. Aos domingos a loja permanece fechada. Você também pode acompanhar o status em tempo real no topo do site.',
  },
  {
    id: 'localizacao-cavaleiro',
    question: 'Onde fica a ótica em Cavaleiro e como chegar?',
    answer: `Estamos na ${BRAND.fullAddress}. Cuidamos da sua visão com carinho em Cavaleiro desde ${BRAND.foundedYear}. Você pode traçar a rota oficial direto pelo Google Maps.`,
    link: {
      label: 'Abrir rota no Google Maps',
      href: BRAND.googleMapsUrl,
      kind: 'maps',
    },
  },
  {
    id: 'atendimento-whatsapp',
    question: 'Posso tirar dúvidas sobre minha receita ou modelos pelo WhatsApp antes de ir?',
    answer: `Sim! Nossa equipe atende diretamente pelo WhatsApp oficial ${BRAND.whatsappDisplay} para orientar sobre armações, consultas e informações de acordo com a sua receita, de forma transparente e sem compromisso.`,
    link: {
      label: 'Tirar dúvida no WhatsApp agora',
      href: buildWhatsAppUrl(
        'Olá! Vim pela seção de Dúvidas Frequentes do site da Ótica Super Styllo e gostaria de tirar uma dúvida com a equipe.',
      ),
      kind: 'whatsapp',
    },
  },
];

function PlusIndicatorIcon({ isOpen }: { isOpen: boolean }) {
  return (
    <svg
      viewBox="0 0 16 16"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.75"
      strokeLinecap="round"
      aria-hidden="true"
      className={`w-3.5 h-3.5 transition-transform duration-200 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none ${
        isOpen ? 'rotate-45' : 'rotate-0'
      }`}
    >
      <path d="M8 3.25v9.5" />
      <path d="M3.25 8h9.5" />
    </svg>
  );
}

export function FaqSection() {
  // Strictly null on initial load so every FAQ item starts closed
  const [openId, setOpenId] = useState<string | null>(null);

  const handleToggle = (id: string) => {
    setOpenId((prev) => (prev === id ? null : id));
  };

  return (
    <section
      id="duvidas"
      aria-labelledby="duvidas-titulo"
      className="py-16 sm:py-22 lg:py-26 border-t border-[#E8E2D5] dark:border-[#1D4238] bg-[#FAF8F4] dark:bg-[#071713]"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Editorial Intro Column */}
          <Reveal className="lg:col-span-4">
            <h2
              id="duvidas-titulo"
              className="font-serif text-[clamp(2rem,3.5vw,2.95rem)] font-semibold leading-[1.08] tracking-[-0.02em] text-[#06352C] dark:text-[#F5F1E8]"
            >
              Dúvidas frequentes
            </h2>
            <p className="mt-3.5 text-[0.96rem] sm:text-[1.02rem] leading-relaxed text-[#4B5B55] dark:text-[#B6C7C0] max-w-[44ch]">
              Respostas diretas sobre consultas diárias, armações, horários e atendimento presencial
              em Cavaleiro.
            </p>

            <div className="mt-6 pt-5 border-t border-[#E8E2D5] dark:border-[#1D4238]">
              <p className="text-xs leading-relaxed text-[#4B5B55] dark:text-[#B6C7C0]">
                Prefere falar diretamente com a nossa equipe?
              </p>
              <a
                href={buildWhatsAppUrl(
                  'Olá! Vim pelo site da Ótica Super Styllo e gostaria de tirar uma dúvida.',
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="group mt-2 inline-flex items-center gap-2 text-sm font-semibold text-[#06352C] dark:text-[#F5F1E8] hover:text-[#0B4A3E] dark:hover:text-[#D9B253] active:scale-[0.98] transition-[transform,color] duration-220 ease-[cubic-bezier(0.22,1,0.36,1)] min-h-[44px]"
              >
                <WhatsAppIcon className="w-4 h-4 shrink-0 text-[#06352C] dark:text-[#D9B253]" />
                <span className="underline decoration-[#C9A44C]/70 dark:decoration-[#D9B253]/65 underline-offset-4 group-hover:decoration-[#06352C] dark:group-hover:decoration-[#D9B253]">
                  Falar pelo WhatsApp
                </span>
                <ArrowUpRight
                  className="w-4 h-4 shrink-0 text-[#B8923A] dark:text-[#D9B253] transition-transform duration-220 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  aria-hidden="true"
                />
              </a>
            </div>
          </Reveal>

          {/* Clean Static-Border Accordion Items (Zero Border Beam, Zero Chevron Arrows) */}
          <div className="lg:col-span-8 space-y-3">
            {FAQ_ITEMS.map((item, index) => {
              const isOpen = openId === item.id;
              const triggerId = `faq-trigger-${item.id}`;
              const panelId = `faq-panel-${item.id}`;

              return (
                <Reveal key={item.id} delayMs={index * 36}>
                  <div
                    className={`rounded-2xl bg-white dark:bg-[#0D241E] border transition-[border-color,background-color] duration-220 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                      isOpen
                        ? 'border-[#C9A44C]/65 dark:border-[#D9B253]/50'
                        : 'border-[#E8E2D5] dark:border-[#1D4238] hover:border-[#C9A44C]/45 dark:hover:border-[#D9B253]/35'
                    }`}
                  >
                    <h3 className="m-0 font-sans">
                      <button
                        id={triggerId}
                        type="button"
                        aria-expanded={isOpen}
                        aria-controls={panelId}
                        onClick={() => handleToggle(item.id)}
                        className="w-full min-h-[56px] px-5 sm:px-6 py-4 flex items-center justify-between gap-4 text-left rounded-2xl focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-[#C9A44C] active:scale-[0.995] transition-[transform,color] duration-200 ease-[cubic-bezier(0.22,1,0.36,1)] cursor-pointer"
                      >
                        <span className="text-[0.96rem] sm:text-[1.02rem] font-semibold leading-snug text-[#06352C] dark:text-[#F5F1E8]">
                          {item.question}
                        </span>

                        {/* Circular + / × Indicator (rotates 45deg, zero chevron-down) */}
                        <span
                          aria-hidden="true"
                          className={`w-8 h-8 rounded-full border shrink-0 flex items-center justify-center transition-[border-color,background-color,color] duration-200 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                            isOpen
                              ? 'border-[#06352C]/45 bg-[#06352C]/[0.06] text-[#06352C] dark:border-[#D9B253]/70 dark:bg-[#D9B253]/12 dark:text-[#D9B253]'
                              : 'border-[#E8E2D5] bg-[#FAF8F4] text-[#06352C] dark:border-[#1D4238] dark:bg-[#071713] dark:text-[#D9B253]'
                          }`}
                        >
                          <PlusIndicatorIcon isOpen={isOpen} />
                        </span>
                      </button>
                    </h3>

                    {isOpen && (
                      <div
                        id={panelId}
                        role="region"
                        aria-labelledby={triggerId}
                        className="faq-answer-reveal px-5 sm:px-6 pb-5 pt-0.5"
                      >
                        <div className="pt-3 border-t border-[#E8E2D5]/75 dark:border-[#1D4238]">
                          <p className="text-[0.93rem] sm:text-[0.96rem] leading-relaxed text-[#4B5B55] dark:text-[#C4D3CD] max-w-[65ch]">
                            {item.answer}
                          </p>

                          {item.link && (
                            <a
                              href={item.link.href}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="group mt-3.5 inline-flex items-center gap-2 text-xs sm:text-sm font-semibold text-[#06352C] dark:text-[#D9B253] hover:text-[#0B4A3E] dark:hover:text-[#F3DC96] active:scale-[0.98] transition-[transform,color] duration-200 ease-[cubic-bezier(0.22,1,0.36,1)] min-h-[44px] py-1"
                            >
                              {item.link.kind === 'whatsapp' ? (
                                <WhatsAppIcon className="w-4 h-4 shrink-0 text-[#06352C] dark:text-[#D9B253]" />
                              ) : (
                                <MapPin
                                  className="w-4 h-4 shrink-0 text-[#B8923A] dark:text-[#D9B253]"
                                  aria-hidden="true"
                                />
                              )}
                              <span className="underline decoration-[#C9A44C]/70 dark:decoration-[#D9B253]/65 underline-offset-4">
                                {item.link.label}
                              </span>
                              <ArrowUpRight
                                className="w-3.5 h-3.5 shrink-0 text-[#B8923A] dark:text-[#D9B253] transition-transform duration-200 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                                aria-hidden="true"
                              />
                            </a>
                          )}
                        </div>
                      </div>
                    )}
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
