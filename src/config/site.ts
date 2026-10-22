export const siteConfig = {
  name: 'Al Santuario',
  tagline: 'Espai gastronòmic i vins - Xàbia',
  copyrightYear: 2026,
  address: {
    line1: 'Ctra. del Cap de Sant Antoni, 27',
    line2: '03730 Xàbia, Alicante',
  },
  contact: {
    whatsapp: '+34 685 76 11 65',
    // Formato internacional sin espacios ni signos, para enlaces tel: y wa.me
    phoneHref: 'tel:+34685761165',
    whatsappUrl: 'https://wa.me/34685761165',
    email: 'alsantuarioxabia@gmail.com',
    instagramHandle: '@alsantuario.xabia',
    instagramUrl: 'https://www.instagram.com/alsantuario.xabia/',
  },
  // Abre la navegación paso a paso en Google Maps (y en la app nativa si está instalada)
  directionsUrl:
    'https://www.google.com/maps/dir/?api=1&destination=' +
    encodeURIComponent('Ctra. del Cap de Sant Antoni, 27, 03730 Xàbia, Alicante'),
  reservation: {
    url: {
      es: 'https://www.covermanager.com/reservation/module_restaurant/Al-Santurario-Restaurante/catalan',
      en: 'https://www.covermanager.com/reservation/module_restaurant/Al-Santurario-Restaurante/english',
    },
  },
};
