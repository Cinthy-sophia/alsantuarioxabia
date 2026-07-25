import { siteConfig } from '../config/site';
import { colors } from '../theme';

export default function Footer() {
  return (
    <footer className="py-12" style={{ backgroundColor: colors.footer }}>
      <div className="max-w-6xl mx-auto px-6 text-center">
        <div className="flex items-center justify-center mb-4">
          <div className="rounded overflow-hidden">
            <img src="logo.png" alt={`${siteConfig.name} Logo`} className="h-28 md:h-32 w-auto object-contain" />
          </div>
        </div>
        <p className="text-gray-600 mb-4">{siteConfig.tagline}</p>
        <p className="text-gray-500 text-sm">
          © {siteConfig.copyrightYear} {siteConfig.name}. Todos los derechos reservados.
        </p>
      </div>
    </footer>
  );
}
