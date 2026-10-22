import type { Localized } from '../i18n/lang';

export interface GalleryImage {
  src: string;
  alt: Localized;
}

export const galleryImages: GalleryImage[] = [
  { src: 'comida/pasta-2.jpg', alt: { es: 'Mesa en el patio', en: 'Table in the courtyard' } },
  { src: 'comida/redondo-9.jpg', alt: { es: 'Mesa en el patio', en: 'Table in the courtyard' } },
  { src: 'comida/tartar-2.jpg', alt: { es: 'Mesa en el patio', en: 'Table in the courtyard' } },
  { src: 'comida/tiramisu.jpg', alt: { es: 'Interior del restaurante', en: 'Inside the restaurant' } },
  { src: 'bodega-6.jpg', alt: { es: 'Bodega de vinos', en: 'Wine cellar' } },
  { src: 'mesa-copia.jpg', alt: { es: 'Mesa en el patio', en: 'Table in the courtyard' } },
  { src: 'bodega-5.jpg', alt: { es: 'Bodega de vinos', en: 'Wine cellar' } },
  { src: 'patio-back.jpg', alt: { es: 'Patio rodeado de plantas', en: 'Courtyard surrounded by plants' } },
  { src: 'mano-vino.jpg', alt: { es: 'Vino en la mano', en: 'Glass of wine in hand' } },
  { src: 'vino-copa.jpg', alt: { es: 'Vino en la copa', en: 'Wine in the glass' } },
];
