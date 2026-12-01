# Al Santuario

Sitio web oficial de "Restaurante Al Santuario", un restaurante mediterráneo en Xàbia. Landing page de una sola página (scroll) con la carta integrada, historia, galería, horarios e información de contacto/reservas.

## Finalidad de la web

La web es el escaparate online del restaurante. Está pensada para que quien la visite, sobre todo desde el móvil, pueda:

- **Ver la carta** con precios y alérgenos, o descargarla en PDF.
- **Reservar mesa** online (CoverManager) sin salir de la web, o hacerlo por WhatsApp o teléfono.
- **Consultar el horario** que se aplica ese mes. Cambia según la temporada y se elige solo según la fecha.
- **Llegar al restaurante**, con un mapa y un enlace que abre la ruta en Google Maps.
- **Conocer el sitio**: su historia, el equipo y una galería de fotos del local y los platos.

Todo el contenido está en español e inglés. La web siempre abre en español y el visitante puede cambiar de idioma desde la barra de navegación.

## Características técnicas

- Framework: React 18 + TypeScript
- Build tool: Vite
- Estilos: Tailwind CSS
- Iconos: lucide-react
- Sin backend: contenido estático, servido como sitio SPA
- Reservas: motor de CoverManager embebido en un iframe
- Idiomas: ES/EN mediante un contexto de React propio (`src/i18n/`), sin librerías externas

## Partes del front

La página se monta en `App.tsx`. De arriba abajo:

| Parte | Componente | Qué muestra |
|---|---|---|
| Navegación | `Nav.tsx` | Barra fija con logo, enlaces a Carta, Historia y Contacto, selector de idioma ES/EN y botón "Reservar". En móvil se convierte en un menú desplegable. |
| Portada | `Hero.tsx` | Foto de la fachada a pantalla completa con efecto parallax (una imagen distinta en móvil y en escritorio) y dos botones: "Descubre nuestra carta" y "Reserva una mesa". |
| Carta | `Carta.tsx` | Carta completa con platos, descripciones, precios y alérgenos, que va apareciendo al hacer scroll. Al final están los enlaces a los PDF de platos y postres. |
| Historia | `Historia.tsx` | Texto sobre el restaurante, foto del equipo y galería de imágenes deslizable. |
| Contacto | `Contacto.tsx` | Mapa con enlace a la ruta, reservas (online y WhatsApp), teléfono, horario del mes en curso y dirección. |
| Pie de página | `Footer.tsx` | Logo, eslogan, Instagram, email y copyright. |
| Modal de reservas | `ReservationModal.tsx` | Ventana que se abre desde cualquier botón "Reservar" con el motor de CoverManager en el idioma activo. |
| Barra de acciones móvil | `MobileActionBar.tsx` | Barra fija inferior, solo en móvil, con Reservar, Llamar y Cómo llegar. |

Componentes de apoyo:

- `LanguageSwitch.tsx`: botones ES | EN que usa la navegación.
- `Reveal.tsx`: animaciones de aparición al hacer scroll. No se animan si el usuario tiene activado "reducir movimiento".
- `InstagramIcon.tsx`: icono de Instagram, que no está en lucide-react.

## Estructura del proyecto

```
src/
├── main.tsx                # Punto de entrada: monta <App /> dentro del LanguageProvider
├── App.tsx                 # Composición de la página: monta las secciones y el estado del modal de reservas
├── theme.ts                # Colores de marca y gradientes de fondo, centralizados
├── components/
│   ├── Nav.tsx               # Barra de navegación fija + selector de idioma
│   ├── Hero.tsx              # Sección de portada (parallax + CTAs)
│   ├── Carta.tsx             # Carta del restaurante (scroll-reveal) + enlaces a los PDF
│   ├── Historia.tsx          # Historia del restaurante + galería de imágenes
│   ├── Contacto.tsx          # Mapa, horarios, reservas y contacto
│   ├── Footer.tsx            # Pie de página
│   ├── ReservationModal.tsx  # Modal con el motor de reservas (CoverManager) embebido
│   ├── MobileActionBar.tsx   # Barra fija inferior en móvil (reservar / llamar / cómo llegar)
│   ├── LanguageSwitch.tsx    # Botones ES | EN
│   ├── Reveal.tsx            # Animaciones de aparición al hacer scroll
│   └── InstagramIcon.tsx     # Icono de Instagram (no incluido en lucide-react)
├── data/
│   ├── carta.ts              # Platos, precios, alérgenos y traducciones ES/EN de la carta
│   ├── gallery.ts            # Imágenes de la galería de "Historia"
│   └── schedule.ts           # Horarios de apertura por temporada/mes
├── i18n/
│   ├── lang.ts               # Tipos Lang/Localized y hook useLang()
│   └── LanguageProvider.tsx  # Contexto con el idioma activo (siempre arranca en español)
├── config/
│   └── site.ts               # Nombre, dirección, contacto, WhatsApp, Instagram, URL de reservas
├── hooks/
│   ├── useIsMobile.ts        # Detecta breakpoint móvil (basado en el ancho de ventana)
│   └── useScrollY.ts         # Posición de scroll (usado para el parallax del hero)
└── utils/
    └── scroll.ts             # scrollToSection() para el scroll suave a cada sección

public/                       # Imágenes (.jpg + .webp, con versiones -640 para móvil), logo y PDF
documents/                    # Documentación interna (no se publica en la web)
```

## Ficheros PDF de la carta

Los PDF de `public/` tienen nombres alfanuméricos para que sus direcciones no sean fáciles de adivinar:

| Fichero | Contenido | Dónde se enlaza |
|---|---|---|
| `public/hneyosekcn1t.pdf` | Carta de platos (antes `Carta Platos final.pdf`) | `Carta.tsx` → "Carta de platos (PDF)" |
| `public/0pcpbdll6sey.pdf` | Carta de postres (antes `postresss.pdf`) | `Carta.tsx` → "Carta de postres (PDF)" |
| `public/vdxt0738zrmy.pdf` | Carta anterior (antes `carta_santuario.pdf`) | Ninguna página lo enlaza ahora mismo |

Para **actualizar un PDF**, sustituye el fichero manteniendo el mismo nombre y no hace falta tocar el código. Si le cambias el nombre, actualiza también el `href` correspondiente en `src/components/Carta.tsx`. Ten en cuenta que los QR o enlaces ya compartidos que apunten al nombre antiguo dejarán de funcionar.

## Cómo hacer cambios habituales

- **Cambiar un plato, precio o alérgeno de la carta:** edita `src/data/carta.ts`. Cada plato tiene nombre, descripción, precio y alérgenos en español e inglés.
- **Actualizar los PDF de la carta:** consulta la sección [Ficheros PDF de la carta](#ficheros-pdf-de-la-carta).
- **Añadir/quitar fotos de la galería:** edita el array en `src/data/gallery.ts` y añade la imagen correspondiente en `public/`.
- **Cambiar horarios por temporada:** edita `src/data/schedule.ts`. `monthSchedules` tiene un bloque por mes o rango de meses (julio, agosto y el invierno 2026-27) y `defaultSchedule` se aplica al resto del año. Para marcar un día como cerrado usa `hours: 'closed'`. Cada bloque puede limitarse a un año (`year`) o empezar a partir de un día del mes (`fromDay`).
- **Poner un aviso en la web (cierres, días especiales...):** edita `src/data/announcements.ts`. Cada aviso tiene fechas de inicio y fin y se muestra como una franja encima de la navegación solo entre esas fechas. El visitante puede cerrarlo; si cambias el texto, cambia también el `id` para que vuelva a salir a quien ya lo cerró.
- **Cambiar teléfono, email, Instagram, dirección o URL de reservas:** edita `src/config/site.ts`.
- **Cambiar textos de una sección:** cada componente tiene al principio un objeto `copy` con los textos en `es` y `en`.
- **Cambiar la paleta de colores:** edita `src/theme.ts`.
- **Añadir una nueva sección a la página:** crea un componente en `src/components/` y móntalo en `App.tsx`.

## Instrucciones para desplegar el proyecto en local

1. **Clona el repositorio:**
   ```bash
   git clone <URL-del-repositorio>
   cd "Al Santuario"
   ```

2. **Instala las dependencias:**
   ```bash
   npm install
   ```

3. **Inicia el servidor de desarrollo:**
   ```bash
   npm run dev
   ```
   Luego abre tu navegador en [http://localhost:5173](http://localhost:5173)

---

## Scripts disponibles

Estos son los comandos principales que puedes ejecutar con `npm run`:

- **dev**: Inicia el servidor de desarrollo usando Vite. Permite ver los cambios en tiempo real mientras desarrollas la aplicación.
  ```bash
  npm run dev
  ```
- **build**: Genera una versión optimizada y lista para producción del sitio en la carpeta `dist`.
  ```bash
  npm run build
  ```
- **lint**: Ejecuta ESLint para analizar el código y detectar posibles errores o malas prácticas.
  ```bash
  npm run lint
  ```
- **preview**: Sirve localmente la versión de producción generada en `dist` para comprobar cómo se verá el sitio una vez desplegado.
  ```bash
  npm run preview
  ```
