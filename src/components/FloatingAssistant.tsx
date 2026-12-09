import { useEffect, useRef, useState, type FormEvent } from 'react';
import { MapPin, Send, X } from 'lucide-react';
import { BRAND, buildWhatsAppUrl } from '../data/brand';
import {
  getAssistantReply,
  QUICK_CHIPS,
  type AssistantSecondaryLink,
} from '../utils/assistantEngine';
import { AssistantChatIcon, GoogleStarIcon, WhatsAppIcon } from './BrandIcons';

interface ChatMessage {
  id: string;
  sender: 'assistant' | 'user';
  text: string;
  whatsappLabel?: string;
  whatsappUrl?: string;
  secondaryLink?: AssistantSecondaryLink;
}

const INITIAL_MESSAGE: ChatMessage = {
  id: 'welcome',
  sender: 'assistant',
  text: `Olá! Seja bem-vindo(a) à ${BRAND.name}. Como podemos cuidar da sua visão hoje? Escolha um assunto abaixo ou escreva sua dúvida.`,
};

export function FloatingAssistant() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>([INITIAL_MESSAGE]);
  const [inputValue, setInputValue] = useState('');
  const [logoError, setLogoError] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement | null>(null);
  const inputRef = useRef<HTMLInputElement | null>(null);

  useEffect(() => {
    if (isOpen) {
      messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    }
  }, [messages, isOpen]);

  useEffect(() => {
    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === 'Escape' && isOpen) {
        setIsOpen(false);
      }
    };
    window.addEventListener('keydown', handleEscape);
    return () => window.removeEventListener('keydown', handleEscape);
  }, [isOpen]);

  const sendQuestion = (rawText: string) => {
    const trimmed = rawText.trim();
    if (!trimmed) return;

    const reply = getAssistantReply(trimmed);
    const now = Date.now();

    setMessages((prev) => [
      ...prev,
      {
        id: `user-${now}`,
        sender: 'user',
        text: trimmed,
      },
      {
        id: `assistant-${now + 1}`,
        sender: 'assistant',
        text: reply.text,
        whatsappLabel: reply.whatsappLabel,
        whatsappUrl: reply.whatsappUrl,
        secondaryLink: reply.secondaryLink,
      },
    ]);
    setInputValue('');
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    sendQuestion(inputValue);
  };

  const directWhatsAppUrl = buildWhatsAppUrl(
    'Olá! Vim pelo site da Ótica Super Styllo e gostaria de atendimento.',
  );

  return (
    <div className="fixed right-4 safe-bottom-stack z-[60] flex flex-col items-end gap-3 pointer-events-none">
      {/* Smooth Open/Close Compact Front-End Assistant Panel (opacity + translateY + scale) */}
      <section
        role="dialog"
        aria-label="Atendimento da Ótica Super Styllo"
        aria-hidden={!isOpen}
        className={`origin-bottom-right w-[calc(100vw-2rem)] sm:w-[370px] max-h-[min(460px,calc(100dvh-13rem))] rounded-2xl border border-[#E8E2D5] dark:border-[#1D4238] bg-white dark:bg-[#0D241E] shadow-[0_18px_40px_-12px_rgba(6,53,44,0.22)] dark:shadow-[0_22px_48px_-12px_rgba(0,0,0,0.75)] flex flex-col overflow-hidden transition-[opacity,transform,background-color] duration-250 ease-[cubic-bezier(0.22,1,0.36,1)] ${
          isOpen
            ? 'opacity-100 translate-y-0 scale-100 pointer-events-auto'
            : 'opacity-0 translate-y-3 scale-95 pointer-events-none'
        }`}
      >
        {/* Header */}
        <div className="bg-white dark:bg-[#091D18] px-4 py-3.5 flex items-center justify-between gap-3 border-b border-[#E8E2D5] dark:border-[#1D4238] shrink-0">
          <div className="flex items-center gap-2.5 min-w-0">
            <span className="w-9 h-9 rounded-full aspect-square bg-[#06352C] p-0.5 border border-[#C9A44C]/65 dark:border-[#D9B253]/70 flex items-center justify-center shrink-0 overflow-hidden">
              {!logoError ? (
                <img
                  src={BRAND.logoSrc}
                  alt="Logo Ótica Super Styllo"
                  onError={() => setLogoError(true)}
                  className="w-full h-full rounded-full object-contain"
                  width={36}
                  height={36}
                />
              ) : (
                <span className="font-serif text-xs font-semibold text-[#C9A44C]">SS</span>
              )}
            </span>
            <div className="min-w-0">
              <p className="font-serif text-lg font-semibold leading-tight text-[#06352C] dark:text-[#F5F1E8]">
                {BRAND.name}
              </p>
              <p className="text-[0.72rem] text-[#4B5B55] dark:text-[#D5E2DD] leading-tight">
                Atendimento informativo · Cavaleiro
              </p>
            </div>
          </div>

          <button
            type="button"
            tabIndex={isOpen ? 0 : -1}
            onClick={() => setIsOpen(false)}
            aria-label="Fechar atendimento"
            className="w-11 h-11 -mr-1.5 rounded-xl flex items-center justify-center text-[#4B5B55] dark:text-[#D5E2DD] hover:text-[#06352C] dark:hover:text-[#F5F1E8] hover:bg-[#06352C]/8 dark:hover:bg-white/10 active:scale-[0.96] transition-[transform,background-color,color] duration-220 ease-[cubic-bezier(0.22,1,0.36,1)] shrink-0"
          >
            <X className="w-5 h-5" aria-hidden="true" />
          </button>
        </div>

        {/* Messages Stream */}
        <div className="flex-1 min-h-0 overflow-y-auto px-4 py-4 space-y-3.5 bg-[#FAF8F4] dark:bg-[#071713]">
          {messages.map((msg) => (
            <div
              key={msg.id}
              className={`flex flex-col ${msg.sender === 'user' ? 'items-end' : 'items-start'}`}
            >
              <div
                className={`max-w-[90%] rounded-2xl px-3.5 py-2.5 text-[0.88rem] leading-relaxed ${
                  msg.sender === 'user'
                    ? 'bg-[#06352C] dark:bg-[#145943] text-[#FAF8F4] rounded-br-sm'
                    : 'bg-white dark:bg-[#0D241E] text-[#182420] dark:text-[#F5F1E8] border border-[#E8E2D5] dark:border-[#1D4238] shadow-[0_2px_10px_-4px_rgba(6,53,44,0.06)] rounded-bl-sm'
                }`}
              >
                <p>{msg.text}</p>

                {msg.secondaryLink && (
                  <a
                    href={msg.secondaryLink.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    tabIndex={isOpen ? 0 : -1}
                    className="mt-3 flex items-center justify-center gap-2.5 w-full px-5 py-3.5 rounded-xl border border-[#C9A44C]/65 dark:border-[#D9B253]/45 bg-[#FAF8F4] dark:bg-[#071713] text-[#06352C] dark:text-[#F5F1E8] text-xs font-semibold text-center leading-snug box-border overflow-hidden hover:border-[#B8923A] dark:hover:border-[#D9B253] hover:bg-[#F4F0E7] dark:hover:bg-[#112F27] active:scale-[0.98] transition-[transform,background-color,border-color] duration-220 ease-[cubic-bezier(0.22,1,0.36,1)] min-h-[48px]"
                  >
                    {msg.secondaryLink.kind === 'maps' ? (
                      <MapPin
                        className="w-4 h-4 shrink-0 text-[#B8923A] dark:text-[#D9B253]"
                        aria-hidden="true"
                      />
                    ) : (
                      <GoogleStarIcon className="w-4 h-4 shrink-0 text-[#B8923A] dark:text-[#D9B253]" />
                    )}
                    <span>{msg.secondaryLink.label}</span>
                  </a>
                )}

                {msg.whatsappUrl && msg.whatsappLabel && (
                  <a
                    href={msg.whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    tabIndex={isOpen ? 0 : -1}
                    className="mt-2.5 flex items-center justify-center gap-2.5 w-full px-5 py-3.5 rounded-xl bg-[#06352C] dark:bg-[#145943] border border-transparent dark:border-[#D9B253]/35 text-[#FAF8F4] text-xs font-semibold text-center leading-snug box-border overflow-hidden hover:bg-[#0B4A3E] dark:hover:bg-[#196E53] active:scale-[0.98] transition-[transform,background-color] duration-220 ease-[cubic-bezier(0.22,1,0.36,1)] min-h-[48px]"
                  >
                    <WhatsAppIcon className="w-4 h-4 shrink-0" />
                    <span>{msg.whatsappLabel}</span>
                  </a>
                )}
              </div>
            </div>
          ))}

          {/* Quick-access clickable topic buttons (symmetrical 2x2 grid) */}
          <div className="pt-1.5 grid grid-cols-2 gap-2 w-full">
            {QUICK_CHIPS.map((chip) => (
              <button
                key={chip}
                type="button"
                tabIndex={isOpen ? 0 : -1}
                onClick={() => sendQuestion(chip)}
                className="w-full min-h-[38px] px-2.5 py-2 rounded-xl flex items-center justify-center text-center text-[11px] sm:text-xs font-medium leading-none whitespace-nowrap overflow-hidden box-border border border-[#E8E2D5] dark:border-[#1D4238] bg-white dark:bg-[#0D241E] text-[#06352C] dark:text-[#F5F1E8] hover:border-[#C9A44C] dark:hover:border-[#D9B253]/55 hover:bg-[#F4F0E7]/70 dark:hover:bg-[#112F27] active:scale-[0.98] transition-[transform,border-color,background-color] duration-220 ease-[cubic-bezier(0.22,1,0.36,1)]"
              >
                {chip}
              </button>
            ))}
          </div>

          <div ref={messagesEndRef} />
        </div>

        {/* Input Form (strictly 16px font-size to prevent iOS Safari zoom) */}
        <form
          onSubmit={handleSubmit}
          className="p-3 bg-white dark:bg-[#0D241E] border-t border-[#E8E2D5] dark:border-[#1D4238] flex items-center gap-2 shrink-0"
        >
          <label htmlFor="assistant-input" className="sr-only">
            Escreva sua dúvida para a Ótica Super Styllo
          </label>
          <input
            ref={inputRef}
            id="assistant-input"
            type="text"
            tabIndex={isOpen ? 0 : -1}
            value={inputValue}
            onChange={(event) => setInputValue(event.target.value)}
            placeholder="Escreva sua dúvida..."
            autoComplete="off"
            className="flex-1 min-w-0 h-11 px-3.5 rounded-xl border border-[#E8E2D5] dark:border-[#1D4238] bg-[#FAF8F4] dark:bg-[#071713] text-[16px] text-[#182420] dark:text-[#F5F1E8] placeholder:text-[#4B5B55]/75 dark:placeholder:text-[#B6C7C0]/70 focus:border-[#06352C] dark:focus:border-[#D9B253] focus:bg-white dark:focus:bg-[#071713] focus:outline-none transition-[border-color,background-color] duration-220 ease-[cubic-bezier(0.22,1,0.36,1)]"
          />
          <button
            type="submit"
            tabIndex={isOpen ? 0 : -1}
            aria-label="Enviar mensagem"
            className="w-11 h-11 rounded-xl bg-[#06352C] dark:bg-[#145943] text-[#FAF8F4] flex items-center justify-center hover:bg-[#0B4A3E] dark:hover:bg-[#196E53] active:scale-[0.96] transition-[transform,background-color] duration-220 ease-[cubic-bezier(0.22,1,0.36,1)] shrink-0"
          >
            <Send className="w-4 h-4" aria-hidden="true" />
          </button>
        </form>
      </section>

      {/* Vertical Action Stack: Assistant Button (Top) + Official WhatsApp FAB (Bottom) */}
      <div className="pointer-events-auto flex flex-col items-end gap-3">
        <button
          type="button"
          onClick={() => setIsOpen((prev) => !prev)}
          aria-expanded={isOpen}
          aria-label={
            isOpen
              ? 'Fechar assistente de atendimento da Ótica Super Styllo'
              : 'Abrir assistente de atendimento da Ótica Super Styllo'
          }
          className="w-[52px] h-[52px] rounded-full bg-[#06352C] dark:bg-[#145943] text-[#FAF8F4] border border-[#C9A44C]/65 dark:border-[#D9B253]/65 shadow-[0_8px_22px_-6px_rgba(6,53,44,0.35)] dark:shadow-[0_10px_26px_-6px_rgba(0,0,0,0.65)] flex items-center justify-center hover:bg-[#0B4A3E] dark:hover:bg-[#196E53] active:scale-95 transition-[transform,background-color] duration-220 ease-[cubic-bezier(0.22,1,0.36,1)]"
        >
          {isOpen ? (
            <X className="w-5 h-5" aria-hidden="true" />
          ) : (
            <AssistantChatIcon className="w-5 h-5" />
          )}
        </button>

        <div className="relative flex items-center justify-center">
          <span
            aria-hidden="true"
            className="whatsapp-pulse-ring pointer-events-none absolute inset-0 rounded-full bg-[#25D366]"
          />
          <a
            href={directWhatsAppUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Conversar no WhatsApp oficial da Ótica Super Styllo"
            className="relative z-10 w-[56px] h-[56px] rounded-full bg-[#25D366] text-white shadow-[0_8px_22px_-6px_rgba(37,211,102,0.45)] flex items-center justify-center hover:bg-[#20BD5A] active:scale-95 transition-[transform,background-color] duration-220 ease-[cubic-bezier(0.22,1,0.36,1)]"
          >
            <WhatsAppIcon className="w-7 h-7" />
          </a>
        </div>
      </div>
    </div>
  );
}
