import { useEffect, useRef, useState } from 'react';
import { Loader2, Phone, X } from 'lucide-react';
import { siteConfig } from '../config/site';
import { useLang } from '../i18n/lang';

const copy = {
  es: {
    title: 'Reserva tu mesa',
    close: 'Cerrar',
    loading: 'Cargando el sistema de reservas…',
    iframeTitle: 'Motor de reservas',
    preferCall: '¿Prefieres llamar?',
  },
  en: {
    title: 'Book your table',
    close: 'Close',
    loading: 'Loading the booking system…',
    iframeTitle: 'Booking system',
    preferCall: 'Prefer to call?',
  },
};

export default function ReservationModal({ open, onClose }: { open: boolean; onClose: () => void }) {
  const { lang } = useLang();
  const t = copy[lang];
  const dialogRef = useRef<HTMLDivElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const [loaded, setLoaded] = useState(false);

  // Al cerrarse, reinicia el estado de carga para la próxima apertura
  useEffect(() => {
    if (!open) setLoaded(false);
  }, [open]);

  useEffect(() => {
    if (!open) return;

    const previouslyFocused = document.activeElement as HTMLElement | null;
    closeButtonRef.current?.focus();

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
        return;
      }
      if (e.key !== 'Tab') return;

      // Mantiene el foco dentro del diálogo mientras está abierto
      const focusables = dialogRef.current?.querySelectorAll<HTMLElement>(
        'a[href], button:not([disabled]), iframe, input, select, textarea, [tabindex]:not([tabindex="-1"])'
      );
      if (!focusables || focusables.length === 0) return;

      const first = focusables[0];
      const last = focusables[focusables.length - 1];
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    };

    document.addEventListener('keydown', onKeyDown);
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    return () => {
      document.removeEventListener('keydown', onKeyDown);
      document.body.style.overflow = previousOverflow;
      previouslyFocused?.focus();
    };
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center p-4"
      style={{ backgroundColor: 'rgba(0,0,0,0.6)' }}
      onClick={(e) => { if (e.target === e.currentTarget) onClose(); }}
    >
      <div
        ref={dialogRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby="titulo-reserva"
        className="bg-white rounded-2xl shadow-2xl w-full flex flex-col"
        style={{ maxWidth: '680px', maxHeight: '90vh' }}
      >
        <div className="flex items-center justify-between px-6 py-4 border-b border-gray-100 flex-shrink-0">
          <h2 id="titulo-reserva" className="font-serif text-xl font-bold text-gray-800">
            {t.title}
          </h2>
          <button
            ref={closeButtonRef}
            onClick={onClose}
            className="text-gray-400 hover:text-gray-800 transition-colors p-1 rounded-full hover:bg-gray-100"
            aria-label={t.close}
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="flex-1 overflow-auto relative">
          {!loaded && (
            <div
              className="absolute inset-0 flex flex-col items-center justify-center gap-3 bg-white"
              role="status"
              aria-live="polite"
            >
              <Loader2 className="h-7 w-7 text-emerald-600 animate-spin" />
              <p className="text-sm text-gray-500">{t.loading}</p>
            </div>
          )}
          <iframe
            src={siteConfig.reservation.url[lang]}
            title={t.iframeTitle}
            onLoad={() => setLoaded(true)}
            className="w-full"
            style={{ minHeight: '500px', height: '100%', border: 'none' }}
          />
        </div>

        {/* Alternativa por teléfono, por si el motor de reservas no carga */}
        <div className="px-6 py-3 border-t border-gray-100 flex-shrink-0 text-center">
          <p className="text-sm text-gray-500">
            {t.preferCall}{' '}
            <a
              href={siteConfig.contact.phoneHref}
              className="inline-flex items-center gap-1.5 text-emerald-700 font-semibold hover:text-emerald-800 underline underline-offset-2"
            >
              <Phone className="h-3.5 w-3.5" />
              {siteConfig.contact.whatsapp}
            </a>
          </p>
        </div>
      </div>
    </div>
  );
}
