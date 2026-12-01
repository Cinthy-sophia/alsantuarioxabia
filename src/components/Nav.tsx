import { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { siteConfig } from '../config/site';
import { colors } from '../theme';
import { scrollToSection } from '../utils/scroll';
import { useLang } from '../i18n/lang';
import LanguageSwitch from './LanguageSwitch';
import AnnouncementBar from './AnnouncementBar';

const links = [
  { id: 'carta', label: { es: 'Carta', en: 'Menu' } },
  { id: 'historia', label: { es: 'Historia', en: 'Our story' } },
  { id: 'contacto', label: { es: 'Contacto', en: 'Contact' } },
];

const copy = {
  es: {
    home: 'inicio',
    reserve: 'Reservar',
    reserveTable: 'Reservar mesa',
    openMenu: 'Abrir menú',
    closeMenu: 'Cerrar menú',
  },
  en: {
    home: 'home',
    reserve: 'Book',
    reserveTable: 'Book a table',
    openMenu: 'Open menu',
    closeMenu: 'Close menu',
  },
};

export default function Nav({ onReserve }: { onReserve: () => void }) {
  const { lang } = useLang();
  const t = copy[lang];
  const [menuOpen, setMenuOpen] = useState(false);

  // Cierra el menú con Escape y evita que el fondo haga scroll mientras está abierto
  useEffect(() => {
    if (!menuOpen) return;
    const onKeyDown = (e: KeyboardEvent) => { if (e.key === 'Escape') setMenuOpen(false); };
    window.addEventListener('keydown', onKeyDown);
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      document.body.style.overflow = previousOverflow;
    };
  }, [menuOpen]);

  const go = (id: string) => {
    setMenuOpen(false);
    scrollToSection(id);
  };

  const reserve = () => {
    setMenuOpen(false);
    onReserve();
  };

  return (
    <nav
      className="fixed top-0 w-full z-50 backdrop-blur-sm border-b border-gray-100"
      style={{ backgroundColor: colors.navBg }}
    >
      <AnnouncementBar />
      <div className="max-w-6xl mx-auto px-6 py-4">
        <div className="flex items-center justify-between">
          <button onClick={() => go('hero')} aria-label={`${siteConfig.name} — ${t.home}`}>
            <img
              src="logo.png"
              alt={siteConfig.name}
              width={494}
              height={192}
              className="h-11 md:h-14 w-auto object-contain"
            />
          </button>

          {/* Escritorio */}
          <div className="hidden md:flex items-center space-x-8">
            {links.map((link) => (
              <button
                key={link.id}
                onClick={() => go(link.id)}
                className="font-serif text-gray-600 hover:text-emerald-600 transition-colors"
              >
                {link.label[lang]}
              </button>
            ))}
            <LanguageSwitch />
            <button
              onClick={reserve}
              className="bg-emerald-600 hover:bg-emerald-700 text-white px-5 py-2 rounded-full transition-all duration-300 hover:scale-105 text-sm font-semibold"
            >
              {t.reserve}
            </button>
          </div>

          {/* Móvil */}
          <div className="md:hidden flex items-center gap-3">
            <LanguageSwitch />
            <button
              onClick={() => setMenuOpen((v) => !v)}
              className="text-gray-700 p-2 -mr-2"
              aria-label={menuOpen ? t.closeMenu : t.openMenu}
              aria-expanded={menuOpen}
              aria-controls="menu-movil"
            >
              {menuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>

        {menuOpen && (
          <div id="menu-movil" className="md:hidden pt-4 pb-2 flex flex-col space-y-1">
            {links.map((link) => (
              <button
                key={link.id}
                onClick={() => go(link.id)}
                className="font-serif text-lg text-gray-700 hover:text-emerald-600 transition-colors text-left py-2"
              >
                {link.label[lang]}
              </button>
            ))}
            <button
              onClick={reserve}
              className="mt-2 bg-emerald-600 hover:bg-emerald-700 text-white px-5 py-3 rounded-full transition-colors font-semibold"
            >
              {t.reserveTable}
            </button>
          </div>
        )}
      </div>
    </nav>
  );
}
