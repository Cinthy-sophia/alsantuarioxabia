const cream = '#f9f2e5';

export const colors = {
  cream,
  creamDark: '#f3e5d0',
  mint: '#ecfdf5',
  // El degradado de Contacto termina en cream: el footer lo continúa sin corte
  footer: cream,
  navBg: 'rgba(249, 242, 229, 0.9)',
  heroButtonBg: 'rgb(233 238 240 / 89%)',
  heroButtonText: 'rgb(2 74 52)',
};

export const gradients = {
  cartaSection: `linear-gradient(to bottom, ${colors.cream}, ${colors.creamDark})`,
  historiaSection: `linear-gradient(to bottom, ${colors.creamDark}, ${colors.mint})`,
  contactoSection: `linear-gradient(to bottom, ${colors.mint}, ${colors.cream})`,
};
