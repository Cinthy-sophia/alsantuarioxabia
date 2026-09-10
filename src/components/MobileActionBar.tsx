import { CalendarCheck, Navigation, Phone } from 'lucide-react';
import { siteConfig } from '../config/site';

/**
 * Barra de acciones fija en la parte inferior, solo en móvil.
 * Mantiene reservar / llamar / cómo llegar siempre a un toque de distancia.
 */
export default function MobileActionBar({ onReserve }: { onReserve: () => void }) {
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
        Reservar
      </button>

      <a href={siteConfig.contact.phoneHref} className={`${itemClass} text-gray-700`}>
        <Phone className="h-5 w-5" />
        Llamar
      </a>

      <a
        href={siteConfig.directionsUrl}
        target="_blank"
        rel="noopener noreferrer"
        className={`${itemClass} text-gray-700`}
      >
        <Navigation className="h-5 w-5" />
        Cómo llegar
      </a>
    </div>
  );
}
