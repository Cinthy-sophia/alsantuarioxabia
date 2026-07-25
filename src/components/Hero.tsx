import { ChevronDown } from 'lucide-react';
import { useIsMobile } from '../hooks/useIsMobile';
import { useScrollY } from '../hooks/useScrollY';
import { scrollToSection } from '../utils/scroll';
import { colors } from '../theme';

export default function Hero({ onReserve }: { onReserve: () => void }) {
  const isMobile = useIsMobile();
  const scrollY = useScrollY();

  return (
    <section id="hero" className="relative h-screen flex flex-col items-center justify-center overflow-hidden">
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{
          backgroundImage: isMobile ? 'url(frente-movil-3.jpg)' : 'url(frente-4.jpg)',
          transform: `translateY(${scrollY * 0.5}px)`,
        }}
      />
      <div
        className="absolute inset-0 flex flex-col items-center justify-end z-10 text-center text-white px-6 space-y-4"
        style={{ paddingBottom: '120px' }}
      >
        <button
          onClick={() => scrollToSection('carta')}
          className="inline-flex items-center px-8 py-3 transition-all duration-300 hover:scale-105"
          style={{ backgroundColor: colors.heroButtonBg, borderRadius: '99px' }}
        >
          <span className="font-serif text-base font-bold" style={{ color: colors.heroButtonText }}>
            Descubre nuestra carta
          </span>
        </button>

        <button
          onClick={onReserve}
          className="inline-flex items-center px-8 py-3 transition-all duration-300 hover:scale-105"
          style={{ backgroundColor: colors.heroButtonBg, borderRadius: '99px' }}
        >
          <span className="font-serif text-base" style={{ color: colors.heroButtonText }}>
            Reserva una mesa
          </span>
        </button>
      </div>

      <div className="absolute bottom-8 w-full flex justify-center z-10">
        <ChevronDown className="h-8 w-8 text-white animate-bounce" />
      </div>
    </section>
  );
}
