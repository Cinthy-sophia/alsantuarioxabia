import { useState } from 'react';
import { X } from 'lucide-react';
import { siteConfig } from '../config/site';

type ReservationLang = 'spanish' | 'catalan';

export default function ReservationModal({ open, onClose }: { open: boolean; onClose: () => void }) {
  const [lang, setLang] = useState<ReservationLang>('spanish');

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center p-4"
      style={{ backgroundColor: 'rgba(0,0,0,0.6)' }}
      onClick={(e) => { if (e.target === e.currentTarget) onClose(); }}
    >
      <div
        className="bg-white rounded-2xl shadow-2xl w-full flex flex-col"
        style={{ maxWidth: '680px', maxHeight: '90vh' }}
      >
        <div className="flex items-center justify-between px-6 py-4 border-b border-gray-100 flex-shrink-0">
          <h2 className="font-serif text-xl font-bold text-gray-800">Reserva tu mesa</h2>
          <button
            onClick={onClose}
            className="text-gray-400 hover:text-gray-800 transition-colors p-1 rounded-full hover:bg-gray-100"
            aria-label="Cerrar"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="flex space-x-2 px-6 py-3 border-b border-gray-100 flex-shrink-0">
          <button
            onClick={() => setLang('spanish')}
            className={`px-4 py-1.5 rounded-full text-sm font-semibold transition-colors ${
              lang === 'spanish' ? 'bg-emerald-600 text-white' : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
            }`}
          >
            Español
          </button>
          <button
            onClick={() => setLang('catalan')}
            className={`px-4 py-1.5 rounded-full text-sm font-semibold transition-colors ${
              lang === 'catalan' ? 'bg-emerald-600 text-white' : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
            }`}
          >
            Català/Valencià
          </button>
        </div>

        <div className="flex-1 overflow-auto">
          <iframe
            key={lang}
            src={`${siteConfig.reservation.baseUrl}/${lang}`}
            title="Motor de reservas"
            className="w-full"
            style={{ minHeight: '500px', height: '100%', border: 'none' }}
          />
        </div>
      </div>
    </div>
  );
}
