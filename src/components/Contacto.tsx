import { MapPin, Clock, Mail, MessageCircleMore } from 'lucide-react';
import InstagramIcon from './InstagramIcon';
import { siteConfig } from '../config/site';
import { getScheduleForDate } from '../data/schedule';
import { gradients, colors } from '../theme';

export default function Contacto({ onReserve }: { onReserve: () => void }) {
  const schedule = getScheduleForDate(new Date());

  return (
    <section id="contacto" className="py-16 md:py-20" style={{ background: gradients.contactoSection }}>
      <div className="max-w-6xl mx-auto px-6">
        <div className="text-center mb-12 md:mb-16">
          <h2 className="font-serif text-4xl md:text-5xl font-bold text-gray-800 mb-6">
            Visítanos
          </h2>
          <div className="w-24 h-1 bg-emerald-500 mx-auto" />
        </div>

        <div className="grid lg:grid-cols-2 gap-10 md:gap-12">
          {/* Mapa */}
          <div>
            <img
              src="mapa.png"
              alt="Ubicación del restaurante en el Cabo de San Antonio"
              className="w-full h-auto object-contain rounded-lg shadow-xl"
            />
            <p className="text-gray-600 text-center mt-4">
              {siteConfig.address.line1}, {siteConfig.address.line2}
            </p>
          </div>

          {/* Info de contacto */}
          <div className="space-y-6 md:space-y-8">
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
                    <p className="text-gray-600 mt-2">o por WhatsApp: {siteConfig.contact.whatsapp}</p>
                    <p className="text-sm text-gray-500">Recomendamos reservar con antelación</p>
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

            {/* Redes Sociales */}
            <div className="p-6 md:p-8 rounded-lg border border-emerald-100" style={{ backgroundColor: colors.mint }}>
              <h3 className="font-serif text-2xl font-semibold text-gray-800 mb-6">
                Síguenos
              </h3>
              <div className="flex space-x-4">
                <a
                  href={siteConfig.contact.instagramUrl}
                  className="flex items-center justify-center w-12 h-12 bg-emerald-600 text-white rounded-full hover:bg-emerald-700 transition-colors"
                  aria-label="Instagram"
                >
                  <InstagramIcon className="h-6 w-6" />
                </a>
                <a
                  href={`mailto:${siteConfig.contact.email}`}
                  className="flex items-center justify-center w-12 h-12 bg-emerald-600 text-white rounded-full hover:bg-emerald-700 transition-colors"
                  aria-label="Email"
                >
                  <Mail className="h-6 w-6" />
                </a>
              </div>
              <p className="text-gray-600 mt-4">{siteConfig.contact.instagramHandle}</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
