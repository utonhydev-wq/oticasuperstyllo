import { ChristmasSnowfall } from './components/ChristmasDecorations';
import { FaqSection } from './components/FaqSection';
import { FloatingAssistant } from './components/FloatingAssistant';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { LocationSection } from './components/LocationSection';
import { ServicesSection } from './components/ServicesSection';
import { VideoShowcase } from './components/VideoShowcase';
import { useTheme } from './hooks/useTheme';

export default function App() {
  const { isDark, toggleTheme } = useTheme();

  return (
    <div className="min-h-[100dvh] overflow-x-clip flex flex-col bg-[#FAF8F4] dark:bg-[#071713] text-[#182420] dark:text-[#F5F1E8] transition-colors duration-250 ease-[cubic-bezier(0.22,1,0.36,1)]">
      <a
        href="#conteudo-principal"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:px-4 focus:py-2.5 focus:rounded-xl focus:bg-[#06352C] dark:focus:bg-[#145943] focus:text-[#FAF8F4] focus:text-sm focus:font-semibold"
      >
        Ir para o conteúdo principal
      </a>

      <Header isDark={isDark} onToggleTheme={toggleTheme} />

      <main id="conteudo-principal" className="flex-1">
        <Hero />
        <ServicesSection />
        <VideoShowcase />
        <FaqSection />
        <LocationSection />
      </main>

      <Footer />
      <ChristmasSnowfall isDark={isDark} />
      <FloatingAssistant />
    </div>
  );
}
