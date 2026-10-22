import { CalendarCheck, Navigation, Phone } from 'lucide-react';
import { siteConfig } from '../config/site';
import { useLang } from '../i18n/lang';

const copy = {
  es: { reserve: 'Reservar', call: 'Llamar', directions: 'Cómo llegar' },
  en: { reserve: 'Book', call: 'Call', directions: 'Directions' },
};

/**
 * Barra de acciones fija en la parte inferior, solo en móvil.
 * Mantiene reservar / llamar / cómo llegar siempre a un toque de distancia.
 */
export default function MobileActionBar({ onReserve }: { onReserve: () => void }) {
  const { lang } = useLang();
  const t = copy[lang];
  const itemClass =
    'flex-1 flex flex-col items-center justify-center gap-1 py-2.5 text-[11px] font-semibold tracking-wide';

  return (
    <div
      className="md:hidden fixed bottom-0 inset-x-0 z-40 flex border-t border-emerald-700/20 backdrop-blur-sm"
      style={{
        backgroundColor: 'rgba(249, 242, 229, 0.96)',
        paddingBottom: 'env(safe-area-inset-bottom)',
      }}
    >
      <button onClick={onReserve} className={`${itemClass} text-emerald-700`}>
        <CalendarCheck className="h-5 w-5" />
        {t.reserve}
      </button>

      <a href={siteConfig.contact.phoneHref} className={`${itemClass} text-gray-700`}>
        <Phone className="h-5 w-5" />
        {t.call}
      </a>

      <a
        href={siteConfig.directionsUrl}
        target="_blank"
        rel="noopener noreferrer"
        className={`${itemClass} text-gray-700`}
      >
        <Navigation className="h-5 w-5" />
        {t.directions}
      </a>
    </div>
  );
}
