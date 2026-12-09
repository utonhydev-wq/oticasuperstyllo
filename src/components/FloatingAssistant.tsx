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
    <>
      {/* Smooth Open/Close Compact Front-End Assistant Panel anchored directly above WhatsApp FAB */}
      <section
        role="dialog"
        aria-label="Atendimento da Ótica Super Styllo"
        aria-hidden={!isOpen}
        className={`fixed right-3 sm:right-5 bottom-[calc(5.25rem+env(safe-area-inset-bottom,0px))] z-[60] origin-bottom-right w-[min(86vw,325px)] sm:w-[330px] max-h-[min(390px,calc(100dvh-10.5rem))] rounded-[24px] border border-[#E8E2D5] dark:border-[#1D4238] bg-white dark:bg-[#0D241E] shadow-2xl flex flex-col overflow-hidden transition-[opacity,transform] duration-[220ms] ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none motion-reduce:transform-none ${
          isOpen
            ? 'opacity-100 translate-y-0 scale-100 pointer-events-auto'
            : 'opacity-0 translate-y-2 scale-95 pointer-events-none'
        }`}
      >
        {/* Header */}
        <div className="bg-white dark:bg-[#091D18] px-3.5 py-2.5 flex items-center justify-between gap-2.5 border-b border-[#E8E2D5] dark:border-[#1D4238] shrink-0">
          <div className="flex items-center gap-2 min-w-0">
            <span className="w-7 h-7 rounded-full aspect-square bg-[#06352C] p-0.5 border border-[#C9A44C]/65 dark:border-[#D9B253]/70 flex items-center justify-center shrink-0 overflow-hidden">
              {!logoError ? (
                <img
                  src={BRAND.logoSrc}
                  alt="Logo Ótica Super Styllo"
                  onError={() => setLogoError(true)}
                  className="w-full h-full rounded-full object-contain"
                  width={28}
                  height={28}
                />
              ) : (
                <span className="font-serif text-[10px] font-semibold text-[#C9A44C]">SS</span>
              )}
            </span>
            <div className="min-w-0">
              <p className="text-sm font-semibold leading-tight text-[#06352C] dark:text-[#F5F1E8]">
                {BRAND.name}
              </p>
              <p className="text-[11px] text-[#4B5B55] dark:text-[#D5E2DD] leading-tight">
                Atendimento informativo · Cavaleiro
              </p>
            </div>
          </div>

          <button
            type="button"
            tabIndex={isOpen ? 0 : -1}
            onClick={() => setIsOpen(false)}
            aria-label="Fechar atendimento"
            className="w-8 h-8 -mr-1 rounded-lg flex items-center justify-center text-[#4B5B55] dark:text-[#D5E2DD] hover:text-[#06352C] dark:hover:text-[#F5F1E8] hover:bg-[#06352C]/8 dark:hover:bg-white/10 active:scale-[0.96] transition-[transform,background-color,color] duration-220 ease-[cubic-bezier(0.22,1,0.36,1)] shrink-0"
          >
            <X className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>

        {/* Messages Stream */}
        <div className="flex-1 min-h-0 overflow-y-auto chat-scrollbar px-3.5 py-2.5 space-y-2 bg-[#FAF8F4] dark:bg-[#071713]">
          {messages.map((msg) => (
            <div
              key={msg.id}
              className={`flex flex-col ${msg.sender === 'user' ? 'items-end' : 'items-start'}`}
            >
              <div
                className={`max-w-[90%] rounded-2xl px-3 py-2 text-[13px] leading-snug ${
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
                    className="mt-2 flex items-center justify-center gap-2 w-full px-3 py-2 rounded-lg border border-[#C9A44C]/65 dark:border-[#D9B253]/45 bg-[#FAF8F4] dark:bg-[#071713] text-[#06352C] dark:text-[#F5F1E8] text-xs font-semibold text-center leading-snug box-border overflow-hidden hover:border-[#B8923A] dark:hover:border-[#D9B253] hover:bg-[#F4F0E7] dark:hover:bg-[#112F27] active:scale-[0.98] transition-[transform,background-color,border-color] duration-220 ease-[cubic-bezier(0.22,1,0.36,1)]"
                  >
                    {msg.secondaryLink.kind === 'maps' ? (
                      <MapPin
                        className="w-3.5 h-3.5 shrink-0 text-[#B8923A] dark:text-[#D9B253]"
                        aria-hidden="true"
                      />
                    ) : (
                      <GoogleStarIcon className="w-3.5 h-3.5 shrink-0 text-[#B8923A] dark:text-[#D9B253]" />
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
                    className="mt-2 flex items-center justify-center gap-2 w-full py-2 px-3 rounded-lg bg-[#06352C] dark:bg-[#145943] border border-transparent dark:border-[#D9B253]/35 text-[#FAF8F4] text-xs font-semibold text-center leading-snug box-border overflow-hidden hover:bg-[#0B4A3E] dark:hover:bg-[#196E53] active:scale-[0.98] transition-[transform,background-color] duration-220 ease-[cubic-bezier(0.22,1,0.36,1)]"
                  >
                    <WhatsAppIcon className="w-3.5 h-3.5 shrink-0" />
                    <span>{msg.whatsappLabel}</span>
                  </a>
                )}
              </div>
            </div>
          ))}

          {/* Quick-access clickable topic buttons (symmetrical 2x2 grid) */}
          <div className="pt-1 grid grid-cols-2 gap-1.5 w-full">
            {QUICK_CHIPS.map((chip) => (
              <button
                key={chip}
                type="button"
                tabIndex={isOpen ? 0 : -1}
                onClick={() => sendQuestion(chip)}
                className="w-full min-h-[32px] px-2 py-1.5 rounded-lg flex items-center justify-center text-center text-[11px] font-medium leading-none whitespace-nowrap overflow-hidden box-border border border-[#E8E2D5] dark:border-[#1D4238] bg-white dark:bg-[#0D241E] text-[#06352C] dark:text-[#F5F1E8] hover:border-[#C9A44C] dark:hover:border-[#D9B253]/55 hover:bg-[#F4F0E7]/70 dark:hover:bg-[#112F27] active:scale-[0.98] transition-[transform,border-color,background-color] duration-220 ease-[cubic-bezier(0.22,1,0.36,1)]"
              >
                {chip}
              </button>
            ))}
          </div>

          <div ref={messagesEndRef} />
        </div>

        {/* Input Form (16px on mobile to prevent iOS Safari zoom, 13px on desktop) */}
        <form
          onSubmit={handleSubmit}
          className="px-3 py-2 bg-white dark:bg-[#0D241E] border-t border-[#E8E2D5] dark:border-[#1D4238] flex items-center gap-2 shrink-0"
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
            className="flex-1 min-w-0 h-9 px-3 rounded-lg border border-[#E8E2D5] dark:border-[#1D4238] bg-[#FAF8F4] dark:bg-[#071713] text-[16px] sm:text-[13px] text-[#182420] dark:text-[#F5F1E8] placeholder:text-[#4B5B55]/75 dark:placeholder:text-[#B6C7C0]/70 focus:border-[#06352C] dark:focus:border-[#D9B253] focus:bg-white dark:focus:bg-[#071713] focus:outline-none transition-[border-color,background-color] duration-220 ease-[cubic-bezier(0.22,1,0.36,1)]"
          />
          <button
            type="submit"
            tabIndex={isOpen ? 0 : -1}
            aria-label="Enviar mensagem"
            className="h-9 w-9 sm:h-9 sm:w-9 rounded-lg bg-[#06352C] dark:bg-[#145943] text-[#FAF8F4] flex items-center justify-center hover:bg-[#0B4A3E] dark:hover:bg-[#196E53] active:scale-[0.96] transition-[transform,background-color] duration-220 ease-[cubic-bezier(0.22,1,0.36,1)] shrink-0"
          >
            <Send className="w-3.5 h-3.5" aria-hidden="true" />
          </button>
        </form>
      </section>

      {/* Vertical Action Stack: Assistant Button (hidden while open) + Official WhatsApp FAB */}
      <div className="fixed right-3 sm:right-5 safe-bottom-stack z-[55] flex flex-col items-end gap-3 pointer-events-none">
        <button
          type="button"
          onClick={() => setIsOpen(true)}
          aria-expanded={isOpen}
          aria-hidden={isOpen}
          tabIndex={isOpen ? -1 : 0}
          aria-label="Abrir assistente de atendimento da Ótica Super Styllo"
          className={`w-[52px] h-[52px] rounded-full bg-[#06352C] dark:bg-[#145943] text-[#FAF8F4] border border-[#C9A44C]/65 dark:border-[#D9B253]/65 shadow-[0_8px_22px_-6px_rgba(6,53,44,0.35)] dark:shadow-[0_10px_26px_-6px_rgba(0,0,0,0.65)] flex items-center justify-center hover:bg-[#0B4A3E] dark:hover:bg-[#196E53] active:scale-95 transition-[opacity,transform,background-color] duration-[220ms] ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none motion-reduce:transform-none ${
            isOpen
              ? 'opacity-0 scale-75 pointer-events-none'
              : 'opacity-100 scale-100 pointer-events-auto'
          }`}
        >
          <AssistantChatIcon className="w-5 h-5" />
        </button>

        <div className="relative flex items-center justify-center pointer-events-auto">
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
    </>
  );
}
