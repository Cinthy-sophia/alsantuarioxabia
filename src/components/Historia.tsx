import { useRef } from 'react';
import { ChevronDown } from 'lucide-react';
import { useIsMobile } from '../hooks/useIsMobile';
import { galleryImages } from '../data/gallery';
import { gradients } from '../theme';
import { RevealFade } from './Reveal';

// La galería se muestra a 260px en móvil y 560px en escritorio.
const GALLERY_SIZES = '(max-width: 767px) 260px, 560px';
const stem = (src: string) => src.replace(/\.jpg$/, '');

export default function Historia() {
  const isMobile = useIsMobile();
  const galleryRef = useRef<HTMLDivElement>(null);

  const handleGalleryArrow = (direction: 'left' | 'right') => {
    if (!galleryRef.current) return;
    const scrollAmount = (isMobile ? 280 : 560) + 32;
    galleryRef.current.scrollBy({
      left: direction === 'right' ? scrollAmount : -scrollAmount,
      behavior: 'smooth',
    });
  };

  return (
    <section id="historia" className="py-16 md:py-20" style={{ background: gradients.historiaSection, paddingBottom: '20px' }}>
      <div className="max-w-6xl mx-auto px-6">
        <RevealFade className="text-center mb-12 md:mb-16">
          <h2 className="font-serif text-4xl md:text-5xl font-bold text-gray-800 mb-6">
            Nuestra historia
          </h2>
          <div className="w-24 h-1 bg-emerald-500 mx-auto" />
        </RevealFade>

        <div className="grid md:grid-cols-2 gap-10 md:gap-12 items-center mb-12 md:mb-16">
          <RevealFade className="space-y-6 text-justify order-2 md:order-1">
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
          </RevealFade>
          <RevealFade delay={120} className="relative flex items-center justify-center order-1 md:order-2">
            <picture>
              <source srcSet="equipo.webp" type="image/webp" />
              <img
                src="equipo.jpg"
                alt="Nuestro equipo"
                loading="lazy"
                decoding="async"
                width={1050}
                height={1400}
                className="w-full max-w-lg h-auto aspect-video object-cover rounded-lg shadow-xl"
              />
            </picture>
          </RevealFade>
        </div>

        {/* Galería */}
        <div className="mb-16 pt-10 md:pt-20">
          <RevealFade>
            <h3 className="font-serif text-2xl md:text-4xl font-semibold text-gray-800 mb-6">
              Galería de imágenes
            </h3>
          </RevealFade>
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
                {galleryImages.map((img, idx) => (
                  <div
                    key={idx}
                    className="flex-shrink-0 rounded-lg overflow-hidden shadow-lg"
                    style={{
                      width: isMobile ? 260 : 560,
                      height: isMobile ? 175 : 400,
                      backgroundColor: '#f3f3f3',
                    }}
                  >
                    <picture>
                      <source
                        type="image/webp"
                        sizes={GALLERY_SIZES}
                        srcSet={`${stem(img.src)}-640.webp 640w, ${stem(img.src)}.webp 1600w`}
                      />
                      <img
                        src={img.src}
                        srcSet={`${stem(img.src)}-640.jpg 640w, ${img.src} 1600w`}
                        sizes={GALLERY_SIZES}
                        alt={img.alt}
                        loading="lazy"
                        decoding="async"
                        className="w-full h-full object-cover transition-transform duration-300 hover:scale-105"
                      />
                    </picture>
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
  );
}
