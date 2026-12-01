export function scrollToSection(sectionId: string) {
  const section = document.getElementById(sectionId);
  if (!section) return;
  // Descuenta lo que la barra fija tape por encima de lo habitual (p. ej. cuando hay un aviso)
  const navHeight = document.querySelector('nav')?.getBoundingClientRect().height ?? 0;
  const extra = sectionId === 'hero' ? 0 : Math.max(0, navHeight - 90);
  const top = section.getBoundingClientRect().top + window.scrollY - extra;
  window.scrollTo({ top, behavior: 'smooth' });
}
