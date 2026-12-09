import { FloatingAssistant } from './components/FloatingAssistant';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { LocationSection } from './components/LocationSection';
import { ServicesSection } from './components/ServicesSection';
import { VideoShowcase } from './components/VideoShowcase';

export default function App() {
  return (
    <div className="min-h-[100dvh] overflow-x-clip flex flex-col bg-[#FAF8F4] text-[#182420]">
      <a
        href="#conteudo-principal"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:px-4 focus:py-2.5 focus:rounded-xl focus:bg-[#0F3D2E] focus:text-[#FAF8F4] focus:text-sm focus:font-semibold"
      >
        Ir para o conteúdo principal
      </a>

      <Header />

      <main id="conteudo-principal" className="flex-1">
        <Hero />
        <ServicesSection />
        <VideoShowcase />
        <LocationSection />
      </main>

      <Footer />
      <FloatingAssistant />
    </div>
  );
}
