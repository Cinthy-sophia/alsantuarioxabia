import { MapPin, Clock, MessageCircleMore, Navigation, Phone } from 'lucide-react';
import { siteConfig } from '../config/site';
import { getScheduleForDate } from '../data/schedule';
import { gradients, colors } from '../theme';
import { RevealFade } from './Reveal';

export default function Contacto({ onReserve }: { onReserve: () => void }) {
  const schedule = getScheduleForDate(new Date());

  return (
    <section id="contacto" className="py-16 md:py-20" style={{ background: gradients.contactoSection }}>
      <div className="max-w-6xl mx-auto px-6">
        <RevealFade className="text-center mb-12 md:mb-16">
          <h2 className="font-serif text-4xl md:text-5xl font-bold text-gray-800 mb-6">
            Visítanos
          </h2>
          <div className="w-24 h-1 bg-emerald-500 mx-auto" />
        </RevealFade>

        <div className="grid lg:grid-cols-2 gap-10 md:gap-12">
          {/* Mapa */}
          <RevealFade>
            <a
              href={siteConfig.directionsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="block group"
              aria-label="Abrir indicaciones para llegar al restaurante"
            >
              <picture>
                <source srcSet="mapa.webp" type="image/webp" />
                <img
                  src="mapa.jpg"
                  alt="Ubicación del restaurante en el Cabo de San Antonio"
                  loading="lazy"
                  decoding="async"
                  width={1400}
                  height={933}
                  className="w-full h-auto object-contain rounded-lg shadow-xl transition-transform duration-300 group-hover:scale-[1.01]"
                />
              </picture>
            </a>
            <p className="text-gray-600 text-center mt-4">
              {siteConfig.address.line1}, {siteConfig.address.line2}
            </p>
            <div className="text-center mt-4">
              <a
                href={siteConfig.directionsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 border border-emerald-600 text-emerald-700 hover:bg-emerald-600 hover:text-white px-5 py-2 rounded-full transition-colors text-sm font-semibold"
              >
                <Navigation className="h-4 w-4" />
                Cómo llegar
              </a>
            </div>
          </RevealFade>

          {/* Info de contacto */}
          <RevealFade delay={120} className="space-y-6 md:space-y-8">
            <div className="p-6 md:p-8 rounded-lg border border-rose-100" style={{ backgroundColor: colors.creamDark }}>
              <h3 className="font-serif text-2xl font-semibold text-gray-800 mb-6">
                Información de contacto
              </h3>

              <div className="space-y-6">
                {/* Reservas */}
                <div className="flex items-start space-x-4">
                  <MessageCircleMore className="h-6 w-6 text-emerald-600 mt-1 flex-shrink-0" />
                  <div>
                    <h4 className="text-xl font-semibold text-gray-800">Reservas</h4>
                    <button
                      onClick={onReserve}
                      className="mt-2 inline-flex items-center bg-emerald-600 hover:bg-emerald-700 text-white px-5 py-2 rounded-full transition-all duration-300 hover:scale-105 text-sm font-semibold"
                    >
                      Reservar mesa online
                    </button>
                    <p className="text-gray-600 mt-2">
                      o por WhatsApp:{' '}
                      <a
                        href={siteConfig.contact.whatsappUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-emerald-700 font-semibold hover:text-emerald-800 underline underline-offset-2"
                      >
                        {siteConfig.contact.whatsapp}
                      </a>
                    </p>
                    <p className="text-sm text-gray-500">Recomendamos reservar con antelación</p>
                  </div>
                </div>

                {/* Teléfono */}
                <div className="flex items-start space-x-4">
                  <Phone className="h-6 w-6 text-emerald-600 mt-1 flex-shrink-0" />
                  <div>
                    <h4 className="text-xl font-semibold text-gray-800">Teléfono</h4>
                    <a
                      href={siteConfig.contact.phoneHref}
                      className="text-emerald-700 font-semibold hover:text-emerald-800 underline underline-offset-2"
                    >
                      {siteConfig.contact.whatsapp}
                    </a>
                  </div>
                </div>

                {/* Horarios */}
                <div className="flex items-start space-x-4">
                  <Clock className="h-6 w-6 text-emerald-600 mt-1 flex-shrink-0" />
                  <div>
                    <h4 className="text-xl font-semibold text-gray-800">Horarios</h4>
                    {schedule.rows.map((row, idx) => (
                      <div key={row.days} className={idx > 0 ? 'mt-2' : undefined}>
                        <p className="text-gray-600">{row.days}</p>
                        {row.hours === 'closed' ? (
                          <p className="text-gray-600 font-semibold">DESCANSO</p>
                        ) : (
                          row.hours.map((range) => (
                            <p key={range} className="text-gray-600 font-semibold">
                              {range}
                            </p>
                          ))
                        )}
                      </div>
                    ))}
                  </div>
                </div>

                {/* Dirección */}
                <div className="flex items-start space-x-4">
                  <MapPin className="h-6 w-6 text-emerald-600 mt-1 flex-shrink-0" />
                  <div>
                    <h4 className="text-xl font-semibold text-gray-800">Dirección</h4>
                    <p className="text-gray-600">{siteConfig.address.line1}</p>
                    <p className="text-gray-600">{siteConfig.address.line2}</p>
                  </div>
                </div>
              </div>
            </div>

          </RevealFade>
        </div>
      </div>
    </section>
  );
}
