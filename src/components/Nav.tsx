import { siteConfig } from '../config/site';
import { colors } from '../theme';
import { scrollToSection } from '../utils/scroll';

export default function Nav() {
  return (
    <nav className="fixed top-0 w-full z-50 backdrop-blur-sm border-b border-gray-100" style={{ backgroundColor: colors.navBg }}>
      <div className="max-w-6xl mx-auto px-6 py-4">
        <div className="flex items-center justify-between">
          <span className="font-serif text-xl font-bold text-gray-800">{siteConfig.name}</span>
          <div className="hidden md:flex space-x-8">
            <button onClick={() => scrollToSection('historia')} className="font-serif text-gray-600 hover:text-emerald-600 transition-colors">
              Historia
            </button>
            <button onClick={() => scrollToSection('contacto')} className="font-serif text-gray-600 hover:text-emerald-600 transition-colors">
              Contacto
            </button>
          </div>
        </div>
      </div>
    </nav>
  );
}
