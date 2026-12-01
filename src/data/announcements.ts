import type { Localized } from '../i18n/lang';

export interface Announcement {
  /** Identificador único: si el visitante cierra el aviso, no se le vuelve a mostrar. */
  id: string;
  /** Primer día en que se muestra (AAAA-MM-DD, incluido). */
  from: string;
  /** Último día en que se muestra (AAAA-MM-DD, incluido). */
  until: string;
  text: Localized;
}

export const announcements: Announcement[] = [
  {
    id: 'navidad-2026',
    from: '2026-12-01',
    until: '2026-12-31',
    text: {
      es: 'Navidad: abrimos excepcionalmente el 22, 23, 29 y 30 de diciembre, y cerramos el 24 y el 31. Del 5 de enero a marzo de 2027 cerramos por vacaciones.',
      en: 'Christmas: exceptionally open on December 22, 23, 29 and 30, and closed on December 24 and 31. From January 5 until March 2027 we are closed for holidays.',
    },
  },
  {
    id: 'cierre-invierno-2027-aviso',
    from: '2027-01-01',
    until: '2027-01-04',
    text: {
      es: 'Abrimos del 1 al 3 de enero. Del 5 de enero a marzo de 2027 cerramos por vacaciones.',
      en: 'Open January 1 to 3. From January 5 until March 2027 we are closed for holidays.',
    },
  },
  {
    id: 'cierre-invierno-2027',
    from: '2027-01-05',
    until: '2027-02-28',
    text: {
      es: 'Cerrado por vacaciones hasta marzo de 2027. ¡Nos vemos pronto!',
      en: 'Closed for holidays until March 2027. See you soon!',
    },
  },
];

const toDayKey = (date: Date) =>
  `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}-${String(date.getDate()).padStart(2, '0')}`;

export function getAnnouncementForDate(date: Date): Announcement | undefined {
  const today = toDayKey(date);
  return announcements.find((a) => a.from <= today && today <= a.until);
}
