import React, { useState, useEffect } from 'react';
import { MapPin, Clock, Mail, ChevronDown, FileText, MessageCircleMore, X } from 'lucide-react';

function InstagramIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
      <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
    </svg>
  );
}

function App() {
  const [scrollY, setScrollY] = useState(0);
  const [windowWidth, setWindowWidth] = useState(window.innerWidth);
  const [showReservationModal, setShowReservationModal] = useState(false);
  const [reservationLang, setReservationLang] = useState<'spanish' | 'catalan'>('spanish');

  useEffect(() => {
    const handleScroll = () => setScrollY(window.scrollY);
    const handleResize = () => setWindowWidth(window.innerWidth);
    window.addEventListener('scroll', handleScroll);
    window.addEventListener('resize', handleResize);
    return () => {
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('resize', handleResize);
    };
  }, []);

  const isMobile = windowWidth < 768;

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    element?.scrollIntoView({ behavior: 'smooth' });
  };

  const galleryRef = React.useRef<HTMLDivElement>(null);

  const handleGalleryArrow = (direction: 'left' | 'right') => {
    if (galleryRef.current) {
      const scrollAmount = (isMobile ? 280 : 560) + 32;
      galleryRef.current.scrollBy({
        left: direction === 'right' ? scrollAmount : -scrollAmount,
        behavior: 'smooth',
      });
    }
  };

  return (
    <div className="min-h-screen" style={{ backgroundColor: '#f9f2e5' }}>

      {/* Modal de Reservas */}
      {showReservationModal && (
        <div
          className="fixed inset-0 z-[100] flex items-center justify-center p-4"
          style={{ backgroundColor: 'rgba(0,0,0,0.6)' }}
          onClick={(e) => { if (e.target === e.currentTarget) setShowReservationModal(false); }}
        >
          <div
            className="bg-white rounded-2xl shadow-2xl w-full flex flex-col"
            style={{ maxWidth: '680px', maxHeight: '90vh' }}
          >
            {/* Cabecera */}
            <div className="flex items-center justify-between px-6 py-4 border-b border-gray-100 flex-shrink-0">
              <h2 className="font-serif text-xl font-bold text-gray-800">Reserva tu mesa</h2>
              <button
                onClick={() => setShowReservationModal(false)}
                className="text-gray-400 hover:text-gray-800 transition-colors p-1 rounded-full hover:bg-gray-100"
                aria-label="Cerrar"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
            {/* Selector de idioma */}
            <div className="flex space-x-2 px-6 py-3 border-b border-gray-100 flex-shrink-0">
              <button
                onClick={() => setReservationLang('spanish')}
                className={`px-4 py-1.5 rounded-full text-sm font-semibold transition-colors ${
                  reservationLang === 'spanish'
                    ? 'bg-emerald-600 text-white'
                    : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                }`}
              >
                Español
              </button>
              <button
                onClick={() => setReservationLang('catalan')}
                className={`px-4 py-1.5 rounded-full text-sm font-semibold transition-colors ${
                  reservationLang === 'catalan'
                    ? 'bg-emerald-600 text-white'
                    : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                }`}
              >
                Català/Valencià
              </button>
            </div>
            {/* iFrame */}
            <div className="flex-1 overflow-auto">
              <iframe
                key={reservationLang}
                src={`https://www.covermanager.com/reservation/module_restaurant/Al-Santurario-Restaurante/${reservationLang}`}
                title="Motor de reservas"
                className="w-full"
                style={{ minHeight: '500px', height: '100%', border: 'none' }}
              />
            </div>
          </div>
        </div>
      )}

      {/* Navegación */}
      <nav className="fixed top-0 w-full z-50 backdrop-blur-sm border-b border-gray-100" style={{ backgroundColor: 'rgba(249, 242, 229, 0.9)' }}>
        <div className="max-w-6xl mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <span className="font-serif text-xl font-bold text-gray-800">Al Santuario</span>
            <div className="hidden md:flex space-x-8">
              <button onClick={() => scrollToSection('hero')} className="text-gray-600 hover:text-emerald-600 transition-colors">
                Inicio
              </button>
              <button onClick={() => scrollToSection('historia')} className="text-gray-600 hover:text-emerald-600 transition-colors">
                Historia
              </button>
              <button onClick={() => scrollToSection('contacto')} className="text-gray-600 hover:text-emerald-600 transition-colors">
                Contacto
              </button>
            </div>
          </div>
        </div>
      </nav>

      {/* Hero */}
      <section id="hero" className="relative h-screen flex flex-col items-center justify-center overflow-hidden">
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage: isMobile ? 'url(frente-movil-3.jpg)' : 'url(frente-4.jpg)',
            transform: `translateY(${scrollY * 0.5}px)`,
          }}
        />
        <div
          className="absolute inset-0 flex flex-col items-center justify-end z-10 text-center text-white px-6 space-y-4"
          style={{ paddingBottom: '120px' }}
        >
          <button
            onClick={() => scrollToSection('carta')}
            className="inline-flex items-center px-8 py-3 transition-all duration-300 hover:scale-105"
            style={{ backgroundColor: 'rgb(233 238 240 / 89%)', borderRadius: '99px' }}
          >
            <span className="font-serif text-base font-bold" style={{ color: 'rgb(3 102 72)' }}>
              Descubre nuestra carta
            </span>
          </button>

          <button
            onClick={() => setShowReservationModal(true)}
            className="inline-flex items-center px-8 py-3 transition-all duration-300 hover:scale-105"
            style={{ backgroundColor: 'rgb(233 238 240 / 89%)', borderRadius: '99px' }}
          >
            <span className="font-serif text-base" style={{ color: 'rgb(3 102 72)' }}>
              Reserva una mesa
            </span>
          </button>
        </div>

        <div className="absolute bottom-8 w-full flex justify-center z-10">
          <ChevronDown className="h-8 w-8 text-white animate-bounce" />
        </div>
      </section>

      {/* Carta */}
      <section id="carta" className="py-16 md:py-20" style={{ background: 'linear-gradient(to bottom, #f9f2e5, #f3e5d0)' }}>
        <div className="max-w-6xl mx-auto px-6">
          <div className="text-center mb-12">
            <h2 className="font-serif text-4xl md:text-5xl font-bold text-gray-800 mb-6">
              Nuestra carta
            </h2>
            <div className="w-24 h-1 bg-emerald-500 mx-auto mb-6" />
            <p className="font-serif text-lg md:text-xl text-gray-600 max-w-3xl mx-auto">
              Descubre una selección de platos mediterráneos elaborados con los ingredientes más frescos y de proximidad
            </p>
          </div>

          <div className="max-w-4xl mx-auto">
            <div className="rounded-lg shadow-xl overflow-hidden border border-rose-100" style={{ backgroundColor: '#f9f2e5' }}>
              <div className="p-6 text-center border-t border-rose-100" style={{ backgroundColor: '#f9f2e5' }}>
                <button
                  className="inline-flex items-center space-x-2 bg-emerald-600 hover:bg-emerald-700 text-white px-6 py-3 rounded-full transition-all duration-300 hover:scale-105"
                  onClick={() => window.open('/carta_santuario.pdf', '_blank')}
                >
                  <FileText className="h-5 w-5" />
                  <span>Ver carta completa (PDF)</span>
                </button>
                <p className="font-serif text-lg text-gray-500 mt-3">
                  También disponible en el restaurante
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Historia */}
      <section id="historia" className="py-16 md:py-20" style={{ background: 'linear-gradient(to bottom, #f3e5d0, #ecfdf5)', paddingBottom: '20px' }}>
        <div className="max-w-6xl mx-auto px-6">
          <div className="text-center mb-12 md:mb-16">
            <h2 className="font-serif text-4xl md:text-5xl font-bold text-gray-800 mb-6">
              Nuestra historia
            </h2>
            <div className="w-24 h-1 bg-emerald-500 mx-auto" />
          </div>

          <div className="grid md:grid-cols-2 gap-10 md:gap-12 items-center mb-12 md:mb-16">
            <div className="space-y-6 text-justify order-2 md:order-1">
              <h3 className="font-serif text-2xl md:text-4xl font-semibold text-gray-800 text-left">
                Porque algunos lugares no solo se visitan...{isMobile ? <><br />se sienten</> : ' se sienten'}
              </h3>
              <p className="font-serif text-base md:text-xl text-gray-900 leading-relaxed">
                En el abrazo silencioso del Cabo de San Antonio, donde la Reserva Natural del Montgó susurra historias milenarias, descubre un santuario gastronómico que despierta los sentidos.
              </p>
              <p className="font-serif text-base md:text-xl text-gray-900 leading-relaxed">
                Esta maravillosa casa, renacida del tiempo con alma mediterránea, te invita a vivir momentos que trascienden lo cotidiano. Aquí, cada rincón respira hospitalidad genuina, cada plato es una caricia al paladar y cada copa de nuestra bodega cuidadosamente seleccionada cuenta la historia de nuestra tierra.
              </p>
              <p className="font-serif text-base md:text-xl text-gray-900 leading-relaxed">
                Este es tu refugio donde el tiempo se detiene, donde la brisa marina acompaña cada conversación y donde la magia del Mediterráneo se vuelve tangible en cada experiencia.
              </p>
            </div>
            <div className="relative flex items-center justify-center order-1 md:order-2">
              <img
                src={isMobile ? 'equipo.jpg' : 'equipo.jpg'}
                alt="Nuestro equipo"
                className="w-full max-w-lg h-auto aspect-video object-cover rounded-lg shadow-xl"
              />
            </div>
          </div>

          {/* Galería */}
          <div className="mb-16 pt-10 md:pt-20">
            <h3 className="font-serif text-2xl md:text-4xl font-semibold text-gray-800 mb-6">
              Galería de imágenes
            </h3>
            <div className="relative">
              <button
                onClick={() => handleGalleryArrow('left')}
                className="absolute left-0 top-1/2 -translate-y-1/2 z-10 bg-white bg-opacity-80 hover:bg-emerald-600 hover:text-white text-emerald-600 rounded-full shadow-lg p-2 transition-colors"
                aria-label="Anterior"
              >
                <ChevronDown style={{ transform: 'rotate(90deg)' }} className="h-6 w-6 md:h-8 md:w-8" />
              </button>

              <div
                ref={galleryRef}
                className="overflow-x-auto"
                style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
              >
                <div className="flex space-x-4 md:space-x-8 py-4" style={{ minWidth: 'max-content' }}>
                  {[
                    { src: 'comida/pasta-2.jpg', alt: 'Mesa en el patio' },
                    { src: 'comida/redondo-9.jpg', alt: 'Mesa en el patio' },
                    { src: 'comida/tartar-2.jpg', alt: 'Mesa en el patio' },
                    { src: 'comida/tiramisu.jpg', alt: 'Interior del restaurante' },
                    { src: 'bodega-6.jpg', alt: 'Bodega de vinos' },
                    { src: 'mesa-copia.jpg', alt: 'Mesa en el patio' },
                    { src: 'bodega-5.jpg', alt: 'Bodega de vinos' },
                    { src: 'patio-back.jpg', alt: 'Patio rodeado de plantas' },
                    { src: 'mano-vino.jpg', alt: 'Vino en la mano' },
                    { src: 'vino-copa.jpg', alt: 'Vino en la copa' },
                  ].map((img, idx) => (
                    <div
                      key={idx}
                      className="flex-shrink-0 rounded-lg overflow-hidden shadow-lg"
                      style={{
                        width: isMobile ? 260 : 560,
                        height: isMobile ? 175 : 400,
                        backgroundColor: '#f3f3f3',
                      }}
                    >
                      <img
                        src={img.src}
                        alt={img.alt}
                        className="w-full h-full object-cover transition-transform duration-300 hover:scale-105"
                      />
                    </div>
                  ))}
                </div>
                <style>{`
                  .overflow-x-auto::-webkit-scrollbar { display: none; }
                `}</style>
              </div>

              <button
                onClick={() => handleGalleryArrow('right')}
                className="absolute right-0 top-1/2 -translate-y-1/2 z-10 bg-white bg-opacity-80 hover:bg-emerald-600 hover:text-white text-emerald-600 rounded-full shadow-lg p-2 transition-colors"
                aria-label="Siguiente"
              >
                <ChevronDown style={{ transform: 'rotate(-90deg)' }} className="h-6 w-6 md:h-8 md:w-8" />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Contacto */}
      <section id="contacto" className="py-16 md:py-20" style={{ background: 'linear-gradient(to bottom, #ecfdf5, #f9f2e5)' }}>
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
                Ctra. del Cap de Sant Antoni, 27, 03730 Xàbia, Alicante
              </p>
            </div>

            {/* Info de contacto */}
            <div className="space-y-6 md:space-y-8">
              <div className="p-6 md:p-8 rounded-lg border border-rose-100" style={{ backgroundColor: '#f3e5d0' }}>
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
                        onClick={() => setShowReservationModal(true)}
                        className="mt-2 inline-flex items-center bg-emerald-600 hover:bg-emerald-700 text-white px-5 py-2 rounded-full transition-all duration-300 hover:scale-105 text-sm font-semibold"
                      >
                        Reservar mesa online
                      </button>
                      <p className="text-gray-600 mt-2">o por WhatsApp: +34 685 76 11 65</p>
                      <p className="text-sm text-gray-500">Recomendamos reservar con antelación</p>
                    </div>
                  </div>

                  {/* Horarios */}
                  <div className="flex items-start space-x-4">
                    <Clock className="h-6 w-6 text-emerald-600 mt-1 flex-shrink-0" />
                    <div>
                      <h4 className="text-xl font-semibold text-gray-800">Horarios</h4>
                      {(() => {
                        const month = new Date().getMonth() + 1;
                        if (month === 7) {
                          return (
                            <>
                              <p className="text-gray-600">Lunes</p>
                              <p className="text-gray-600 font-semibold">DESCANSO</p>
                              <div className="h-1" />
                              <p className="text-gray-600">Martes - Domingo</p>
                              <p className="text-gray-600 font-semibold">19:00 - 22:30</p>
                            </>
                          );
                        } else if (month === 8) {
                          return (
                            <>
                              <p className="text-gray-600">Lunes - Domingo</p>
                              <p className="text-gray-600 font-semibold">19:00 - 22:30</p>
                            </>
                          );
                        } else {
                          return (
                            <>
                              <p className="text-gray-600">Lunes y Martes</p>
                              <p className="text-gray-600 font-semibold">DESCANSO</p>
                              <div className="h-1" />
                              <p className="text-gray-600">Miércoles - Domingo</p>
                              <p className="text-gray-600 font-semibold">13:00 - 15:00</p>
                              <p className="text-gray-600 font-semibold">19:00 - 22:00</p>
                            </>
                          );
                        }
                      })()}
                    </div>
                  </div>

                  {/* Dirección */}
                  <div className="flex items-start space-x-4">
                    <MapPin className="h-6 w-6 text-emerald-600 mt-1 flex-shrink-0" />
                    <div>
                      <h4 className="text-xl font-semibold text-gray-800">Dirección</h4>
                      <p className="text-gray-600">Ctra. del Cap de Sant Antoni, 27</p>
                      <p className="text-gray-600">03730 Xàbia, Alicante</p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Redes Sociales */}
              <div className="p-6 md:p-8 rounded-lg border border-emerald-100" style={{ backgroundColor: '#ecfdf5' }}>
                <h3 className="font-serif text-2xl font-semibold text-gray-800 mb-6">
                  Síguenos
                </h3>
                <div className="flex space-x-4">
                  <a
                    href="https://www.instagram.com/alsantuario.xabia/#"
                    className="flex items-center justify-center w-12 h-12 bg-emerald-600 text-white rounded-full hover:bg-emerald-700 transition-colors"
                    aria-label="Instagram"
                  >
                    <InstagramIcon className="h-6 w-6" />
                  </a>
                  <a
                    href="mailto:alsantuarioxabia@gmail.com"
                    className="flex items-center justify-center w-12 h-12 bg-emerald-600 text-white rounded-full hover:bg-emerald-700 transition-colors"
                    aria-label="Email"
                  >
                    <Mail className="h-6 w-6" />
                  </a>
                </div>
                <p className="text-gray-600 mt-4">@alsantuario.xabia</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12" style={{ backgroundColor: '#ede8cc' }}>
        <div className="max-w-6xl mx-auto px-6 text-center">
          <div className="flex items-center justify-center mb-4">
            <div className="rounded overflow-hidden">
              <img src="logo.png" alt="Al Santuario Logo" className="h-28 md:h-32 w-auto object-contain" />
            </div>
          </div>
          <p className="text-gray-600 mb-4">Espai gastronòmic i vins - Xàbia</p>
          <p className="text-gray-500 text-sm">© 2026 Al Santuario. Todos los derechos reservados.</p>
        </div>
      </footer>
    </div>
  );
}

export default App;
