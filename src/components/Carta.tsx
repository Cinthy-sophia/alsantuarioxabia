import { useEffect, useRef, useState } from 'react';
import { FileText } from 'lucide-react';
import { carta, allergenLabels } from '../data/carta';
import { gradients } from '../theme';

type Lang = 'es' | 'en';

const copy = {
  es: {
    heading: 'Nuestra carta',
    subtitle:
      'Descubre una selección de platos mediterráneos elaborados con los ingredientes más frescos y de proximidad',
    disclaimer: 'Alérgenos indicados por plato. Ante cualquier duda o intolerancia, consulta con nuestro equipo.',
    pdfDishes: 'Carta de platos (PDF)',
    pdfDesserts: 'Carta de postres (PDF)',
    alsoAvailable: 'También disponible en el restaurante',
  },
  en: {
    heading: 'Our menu',
    subtitle:
      'Discover a selection of Mediterranean dishes made with the freshest, locally-sourced ingredients',
    disclaimer: 'Allergens are listed per dish. Please check with our team about any doubt or intolerance.',
    pdfDishes: 'Dish menu (PDF)',
    pdfDesserts: 'Dessert menu (PDF)',
    alsoAvailable: 'Also available at the restaurant',
  },
};

function useReveal<T extends HTMLElement>() {
  const ref = useRef<T>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.15, rootMargin: '0px 0px -60px 0px' }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return { ref, visible };
}

function RevealFade({
  children,
  delay = 0,
  className = '',
}: {
  children: React.ReactNode;
  delay?: number;
  className?: string;
}) {
  const { ref, visible } = useReveal<HTMLDivElement>();
  return (
    <div
      ref={ref}
      className={className}
      style={{
        transitionProperty: 'opacity, transform',
        transitionDuration: '700ms',
        transitionTimingFunction: 'cubic-bezier(0.16, 1, 0.3, 1)',
        transitionDelay: `${delay}ms`,
        opacity: visible ? 1 : 0,
        transform: visible ? 'translateY(0)' : 'translateY(24px)',
      }}
    >
      {children}
    </div>
  );
}

function BlueprintLine({ children }: { children: React.ReactNode }) {
  const { ref, visible } = useReveal<HTMLDivElement>();
  return (
    <div ref={ref} className="relative pl-8 md:pl-12">
      <div
        className="absolute left-0 top-1 bottom-1 w-px"
        style={{
          backgroundImage:
            'repeating-linear-gradient(to bottom, rgb(5 150 105 / 55%) 0, rgb(5 150 105 / 55%) 1px, transparent 1px, transparent 10px)',
          transformOrigin: 'top',
          transform: visible ? 'scaleY(1)' : 'scaleY(0)',
          transition: 'transform 900ms cubic-bezier(0.16, 1, 0.3, 1)',
        }}
      />
      {children}
    </div>
  );
}

export default function Carta() {
  const [lang, setLang] = useState<Lang>('es');
  const t = copy[lang];

  return (
    <section
      id="carta"
      className="py-16 md:py-20"
      style={{ background: gradients.cartaSection }}
    >
      <div className="max-w-4xl mx-auto px-6">
        <div className="text-center mb-10">
          <h2 className="font-serif text-4xl md:text-5xl font-bold text-gray-800 mb-6">{t.heading}</h2>
          <div className="w-24 h-1 bg-emerald-500 mx-auto mb-6" />
          <p className="font-serif text-lg md:text-xl text-gray-600 max-w-3xl mx-auto mb-6">{t.subtitle}</p>

          <div className="inline-flex space-x-2">
            <button
              onClick={() => setLang('es')}
              className={`px-4 py-1.5 rounded-full text-sm font-semibold transition-colors ${
                lang === 'es' ? 'bg-emerald-600 text-white' : 'bg-white/60 text-gray-600 hover:bg-white'
              }`}
            >
              Español
            </button>
            <button
              onClick={() => setLang('en')}
              className={`px-4 py-1.5 rounded-full text-sm font-semibold transition-colors ${
                lang === 'en' ? 'bg-emerald-600 text-white' : 'bg-white/60 text-gray-600 hover:bg-white'
              }`}
            >
              English
            </button>
          </div>
        </div>

        <div className="space-y-14">
          {carta.map((category, catIdx) => (
            <div key={category.id}>
              <RevealFade className="flex items-center gap-4 mb-6">
                <span className="font-serif text-sm text-emerald-700 border border-emerald-600 rounded-full w-10 h-10 flex items-center justify-center flex-shrink-0">
                  {String(catIdx + 1).padStart(2, '0')}
                </span>
                <h3 className="font-serif text-xl md:text-2xl font-semibold text-gray-800 uppercase tracking-wide">
                  {category.title[lang]}
                </h3>
                <div className="flex-1 h-px bg-emerald-500/30" />
              </RevealFade>

              <BlueprintLine>
                <div className="space-y-8">
                  {category.dishes.map((dish, dishIdx) => (
                    <RevealFade key={dish.name.es} delay={dishIdx * 90}>
                      <div className="flex items-baseline justify-between gap-3 flex-wrap">
                        <h4 className="font-serif text-lg md:text-xl font-semibold text-gray-800">
                          {dish.name[lang]}
                        </h4>
                        <div className="flex-1 min-w-[24px] border-b border-dotted border-gray-400/70 mx-1 hidden sm:block" />
                        <span className="font-serif text-lg font-bold text-emerald-700 whitespace-nowrap">
                          {dish.price[lang]}
                        </span>
                      </div>
                      {dish.description[lang].split('\n').map((line, lineIdx) => (
                        <p key={lineIdx} className="font-serif text-gray-600 mt-1">
                          {line}
                        </p>
                      ))}
                      {dish.allergens.length > 0 && (
                        <div className="flex flex-wrap gap-2 mt-2">
                          {dish.allergens.map((a) => (
                            <span
                              key={a}
                              className="text-[11px] uppercase tracking-wide border border-gray-300 text-gray-500 rounded-full px-2 py-0.5"
                            >
                              {allergenLabels[a][lang]}
                            </span>
                          ))}
                        </div>
                      )}
                    </RevealFade>
                  ))}

                  {category.groups && category.groups.length > 0 && (
                    <div className="grid sm:grid-cols-2 gap-x-8 gap-y-8 pt-2">
                      {category.groups.map((group, groupIdx) => (
                        <RevealFade key={group.title.es} delay={(category.dishes.length + groupIdx) * 90}>
                          <h5 className="font-serif text-base font-semibold text-gray-800 uppercase tracking-wide mb-3">
                            {group.title[lang]}
                          </h5>
                          <div className="space-y-3">
                            {group.items.map((item) => (
                              <div key={item.name.es}>
                                <div className="flex items-baseline justify-between gap-3">
                                  <span className="font-serif text-gray-800">{item.name[lang]}</span>
                                  <div className="flex-1 min-w-[16px] border-b border-dotted border-gray-400/70 mx-1 hidden sm:block" />
                                  <span className="font-serif font-bold text-emerald-700 whitespace-nowrap">
                                    {item.price[lang]}
                                  </span>
                                </div>
                                {item.allergens.length > 0 && (
                                  <div className="flex flex-wrap gap-1.5 mt-1">
                                    {item.allergens.map((a) => (
                                      <span
                                        key={a}
                                        className="text-[10px] uppercase tracking-wide border border-gray-300 text-gray-500 rounded-full px-1.5 py-0.5"
                                      >
                                        {allergenLabels[a][lang]}
                                      </span>
                                    ))}
                                  </div>
                                )}
                              </div>
                            ))}
                          </div>
                        </RevealFade>
                      ))}
                    </div>
                  )}
                </div>
              </BlueprintLine>
            </div>
          ))}
        </div>

        <p className="text-sm text-gray-500 text-center mt-14 max-w-2xl mx-auto">{t.disclaimer}</p>

        <div className="text-center mt-6 flex flex-col sm:flex-row items-center justify-center gap-2 sm:gap-6">
          <a
            href="/Carta%20Platos%20final.pdf"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center space-x-2 text-emerald-700 hover:text-emerald-800 transition-colors text-sm font-semibold"
          >
            <FileText className="h-4 w-4" />
            <span>{t.pdfDishes}</span>
          </a>
          <a
            href="/postresss.pdf"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center space-x-2 text-emerald-700 hover:text-emerald-800 transition-colors text-sm font-semibold"
          >
            <FileText className="h-4 w-4" />
            <span>{t.pdfDesserts}</span>
          </a>
        </div>
        <p className="font-serif text-gray-500 mt-2 text-sm text-center">{t.alsoAvailable}</p>
      </div>
    </section>
  );
}
