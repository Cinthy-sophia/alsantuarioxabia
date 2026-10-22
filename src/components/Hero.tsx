import { ChevronDown } from 'lucide-react';
import { useIsMobile } from '../hooks/useIsMobile';
import { useScrollY } from '../hooks/useScrollY';
import { scrollToSection } from '../utils/scroll';
import { colors } from '../theme';
import { useLang } from '../i18n/lang';

const copy = {
  es: {
    imageAlt: 'Fachada del restaurante Al Santuario al anochecer',
    discover: 'Descubre nuestra carta',
    reserve: 'Reserva una mesa',
  },
  en: {
    imageAlt: 'Front of Al Santuario restaurant at dusk',
    discover: 'Discover our menu',
    reserve: 'Book a table',
  },
};

export default function Hero({ onReserve }: { onReserve: () => void }) {
  const { lang } = useLang();
  const t = copy[lang];
  const isMobile = useIsMobile();
  const scrollY = useScrollY();
  const base = isMobile ? 'frente-movil-3' : 'frente-4';

  return (
    <section id="hero" className="relative h-screen flex flex-col items-center justify-center overflow-hidden">
      <div
        className="absolute inset-0"
        style={{ transform: `translateY(${scrollY * 0.5}px)` }}
      >
        <picture>
          <source srcSet={`${base}.webp`} type="image/webp" />
          <img
            src={`${base}.jpg`}
            alt={t.imageAlt}
            fetchPriority="high"
            decoding="async"
            className="w-full h-full object-cover"
          />
        </picture>
      </div>
      <div
        className="absolute inset-0 flex flex-col items-center justify-end z-10 text-center text-white px-6 space-y-4"
        style={{ paddingBottom: '120px' }}
      >
        <button
          onClick={() => scrollToSection('carta')}
          className="inline-flex items-center px-8 py-3 transition-all duration-300 hover:scale-105"
          style={{ backgroundColor: colors.heroButtonBg, borderRadius: '99px' }}
        >
          <span className="font-serif text-xl font-bold" style={{ color: colors.heroButtonText }}>
            {t.discover}
          </span>
        </button>

        <button
          onClick={onReserve}
          className="inline-flex items-center px-8 py-3 transition-all duration-300 hover:scale-105"
          style={{ backgroundColor: colors.heroButtonBg, borderRadius: '99px' }}
        >
          <span className="font-serif text-xl" style={{ color: colors.heroButtonText }}>
            {t.reserve}
          </span>
        </button>
      </div>

      <div className="absolute bottom-8 w-full flex justify-center z-10">
        <ChevronDown className="h-8 w-8 text-white animate-bounce" />
      </div>
    </section>
  );
}
