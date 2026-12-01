import { useState } from 'react';
import { Megaphone, X } from 'lucide-react';
import { getAnnouncementForDate } from '../data/announcements';
import { useLang } from '../i18n/lang';

const STORAGE_PREFIX = 'aviso-cerrado:';

const copy = {
  es: { close: 'Cerrar aviso' },
  en: { close: 'Close notice' },
};

function wasDismissed(id: string) {
  try {
    return localStorage.getItem(STORAGE_PREFIX + id) === '1';
  } catch {
    return false;
  }
}

export default function AnnouncementBar() {
  const { lang } = useLang();
  const announcement = getAnnouncementForDate(new Date());
  const [dismissed, setDismissed] = useState(() => (announcement ? wasDismissed(announcement.id) : true));

  if (!announcement || dismissed) return null;

  const dismiss = () => {
    setDismissed(true);
    try {
      localStorage.setItem(STORAGE_PREFIX + announcement.id, '1');
    } catch {
      // Sin almacenamiento disponible: el aviso volverá a salir en la próxima visita
    }
  };

  return (
    <div role="status" className="bg-emerald-100 text-emerald-800 border-b border-emerald-200">
      <div className="max-w-6xl mx-auto px-4 py-2 flex items-center gap-3">
        <Megaphone className="h-5 w-5 flex-shrink-0" aria-hidden="true" />
        <p className="flex-1 font-serif text-base md:text-lg leading-snug text-center">{announcement.text[lang]}</p>
        <button
          onClick={dismiss}
          className="p-1 -mr-1 rounded hover:bg-emerald-200 transition-colors flex-shrink-0"
          aria-label={copy[lang].close}
        >
          <X className="h-5 w-5" />
        </button>
      </div>
    </div>
  );
}
