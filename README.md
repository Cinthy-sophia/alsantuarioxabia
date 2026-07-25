# Al Santuario

Sitio web oficial de "Restaurante Al Santuario", un restaurante mediterráneo en Xàbia. Landing page de una sola página (scroll) con la carta integrada, historia, galería, horarios e información de contacto/reservas.

## Características técnicas

- Framework: React 18 + TypeScript
- Build tool: Vite
- Estilos: Tailwind CSS
- Iconos: lucide-react
- Sin backend: contenido estático, servido como sitio SPA

## Estructura del proyecto

```
src/
├── App.tsx                 # Composición de la página: monta las secciones y el estado del modal de reservas
├── theme.ts                 # Colores de marca y gradientes de fondo, centralizados
├── components/
│   ├── Nav.tsx               # Barra de navegación fija
│   ├── Hero.tsx               # Sección de portada (parallax + CTAs)
│   ├── Carta.tsx              # Carta del restaurante (scroll-reveal, selector ES/EN)
│   ├── Historia.tsx            # Historia del restaurante + galería de imágenes
│   ├── Contacto.tsx             # Mapa, horarios, reservas y redes sociales
│   ├── Footer.tsx               # Pie de página
│   ├── ReservationModal.tsx      # Modal con el motor de reservas (CoverManager) embebido
│   └── InstagramIcon.tsx          # Icono de Instagram (no incluido en lucide-react)
├── data/
│   ├── carta.ts               # Platos, precios, alérgenos y traducciones ES/EN de la carta
│   ├── gallery.ts              # Imágenes de la galería de "Historia"
│   └── schedule.ts              # Horarios de apertura por temporada/mes
├── config/
│   └── site.ts                 # Nombre, dirección, contacto, WhatsApp, Instagram, URL de reservas
├── hooks/
│   ├── useIsMobile.ts            # Detecta breakpoint móvil (basado en el ancho de ventana)
│   └── useScrollY.ts             # Posición de scroll (usado para el parallax del hero)
└── utils/
    └── scroll.ts                 # scrollToSection() para el scroll suave a cada sección
```

## Cómo hacer cambios habituales

- **Cambiar un plato, precio o alérgeno de la carta:** edita `src/data/carta.ts`. Cada plato tiene nombre, descripción, precio y alérgenos en español e inglés.
- **Añadir/quitar fotos de la galería:** edita el array en `src/data/gallery.ts` y añade la imagen correspondiente en `public/`.
- **Cambiar horarios por temporada:** edita `src/data/schedule.ts` (un bloque por mes o rango de meses).
- **Cambiar teléfono, email, Instagram, dirección o URL de reservas:** edita `src/config/site.ts`.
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
