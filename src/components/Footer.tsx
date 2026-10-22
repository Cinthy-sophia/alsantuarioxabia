import { Mail } from 'lucide-react';
import InstagramIcon from './InstagramIcon';
import { siteConfig } from '../config/site';
import { colors } from '../theme';
import { useLang } from '../i18n/lang';

const copy = {
  es: { writeUs: 'Escríbenos a', rights: 'Todos los derechos reservados.' },
  en: { writeUs: 'Email us at', rights: 'All rights reserved.' },
};

export default function Footer() {
  const { lang } = useLang();
  const t = copy[lang];
  // pb extra en móvil para que la barra de acciones fija no tape el contenido
  return (
    <footer className="pt-12 pb-28 md:pb-12" style={{ backgroundColor: colors.footer }}>
      <div className="max-w-6xl mx-auto px-6 text-center">
        <div className="flex items-center justify-center mb-4">
          <img
            src="logo.png"
            alt={`${siteConfig.name} Logo`}
            width={494}
            height={192}
            className="h-28 md:h-32 w-auto object-contain"
          />
        </div>
        <p className="text-gray-600">{siteConfig.tagline}</p>

        {/* Síguenos */}
        <div className="mt-8 flex items-center justify-center space-x-4">
          <a
            href={siteConfig.contact.instagramUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-center w-12 h-12 bg-emerald-600 text-white rounded-full hover:bg-emerald-700 transition-colors"
            aria-label={`Instagram ${siteConfig.contact.instagramHandle}`}
          >
            <InstagramIcon className="h-6 w-6" />
          </a>
          <a
            href={`mailto:${siteConfig.contact.email}`}
            className="flex items-center justify-center w-12 h-12 bg-emerald-600 text-white rounded-full hover:bg-emerald-700 transition-colors"
            aria-label={`${t.writeUs} ${siteConfig.contact.email}`}
          >
            <Mail className="h-6 w-6" />
          </a>
        </div>
        <a
          href={siteConfig.contact.instagramUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-block mt-3 text-gray-600 hover:text-emerald-700 transition-colors"
        >
          {siteConfig.contact.instagramHandle}
        </a>

        <p className="text-gray-500 text-sm mt-8 pt-6 border-t border-gray-900/10">
          © {siteConfig.copyrightYear} {siteConfig.name}. {t.rights}
        </p>
      </div>
    </footer>
  );
}
