# LinkBox

[English](./README.md) | [Español](./README.es.md)

Plantilla rápida, ligera y personalizable tipo **link-in-bio** y perfil personal, inspirada en **Gravatar** y **Linktree**, construida con **Astro** y **CSS vanilla** (nesting nativo, sin frameworks de UI adicionales).

## Características

- **Configuración centralizada:** Solo necesitas editar un archivo: **`src/custom.ts`**.
- **Sistema de temas estilo Gravatar:** Elige entre 8 presets (`classic`, `mocha`, `mint`, `mustard`, `midnight`, `molten-gold`, `earth`, `cyber`) o `custom` con 3 colores (`background`, `surface`, `accent`).
- **Fondo de página flexible:** Prioridad automática (`color` → `image` → `gradient`).
- **Cabecera adaptable:** Imagen personalizada, fondo difuminado con zoom del avatar o tarjeta limpia sin cabecera.
- **Barra social automática:** Solo escribe tu usuario (sin `@`) o URL; los íconos SVG monocromáticos y enlaces se generan automáticamente.
- **Modales de acción:** Ventanas `<dialog>` nativas para **Compartir** (redes + copiar enlace), **Contacto** (WhatsApp y Email) y **Saldo / Donaciones**.
- **Secciones reordenables:** Activa, oculta y reordena `links`, `photos`, `verifiedAccounts` e `interests` mediante Flexbox `order`.
- **Vistas previas OpenGraph automáticas:** Los enlaces obtienen `og:image` en tiempo de compilación, y tu perfil genera su propia imagen OpenGraph (`/open-graph/profile.png`) con `astro-og-canvas`.
- **Astro Fonts API:** Preconfigurada en `astro.config.mjs` (`Anton` para títulos y `Josefin Sans` para texto).
- **Minijuego 404 independiente:** Incluye un juego estilo Galaga en HTML5 `<canvas>` en `/404`.

## Inicio Rápido

Crea un proyecto nuevo usando esta plantilla:

```bash
npm create astro@latest -- --template 98DANH/linkbox
```

O clona el repositorio localmente:

```bash
git clone https://github.com/98DANH/linkbox.git
cd linkbox
npm install
npm run dev
```

## Cómo Personalizar (`src/custom.ts`)

No necesitas tocar código HTML ni CSS. Para personalizar tu página:

1. Entra a la carpeta **`src`** de tu proyecto.
2. Abre el archivo **`custom.ts`** (`src/custom.ts`).
3. Edita los valores dentro de `defaultConfig` y guarda el archivo.

### Qué hace cada opción en `src/custom.ts`

| Sección | Opciones | Qué hace |
| :--- | :--- | :--- |
| **`meta`** | `lang`, `title`, `description`, `keywords`, `author`, `themeColor`, `ogImage`, `robots` | Controla el título de la pestaña del navegador, la descripción en Google, el color de la barra en móviles y los datos al compartir el enlace. |
| **`theme`** | `preset`, `custom` (`background`, `surface`, `accent`) | Elige uno de los 8 temas predefinidos o `"custom"` para definir tus 3 colores: fondo general, superficie de las tarjetas y color de énfasis. |
| **`background`** | `color`, `image`, `gradient` | Sobrescribe el fondo de la página en orden de prioridad: `color` sólido → `image` (desde `public/`, ej: `"/fondo.jpg"`) → `gradient` CSS. Déjalos vacíos (`""`) para usar el del tema. |
| **`avatar`** | `"/profile.png"` | Ruta de tu foto de perfil. Pon tu imagen en `public/` y escríbela empezando con `/` (ej: `"/mi-foto.jpg"`). |
| **`header`** | `showAvatarBackground`, `image` | Cabecera superior de tu tarjeta. Si pones `image` (ej: `"/cabecera.jpg"`), muestra esa imagen. Si está vacía y `showAvatarBackground` es `true`, difumina y hace zoom a tu avatar. Si es `false`, no muestra cabecera. |
| **`profile`** | `name` *(obligatorio)*, `role`, `location`, `bio`, `verified` | Tu nombre, ocupación/título, ciudad, biografía corta e insignia de verificado (`true`/`false`, visible si tienes al menos una red social activa). |
| **`social`** | `threads`, `linkedin`, `github`, `instagram`, `twitter`, `facebook`, `tiktok`, `twitch`, `telegram`, `whatsapp` | Escribe solo tu usuario (sin `@`) o la URL completa. Deja vacío (`""`) o borra las que no uses. Los íconos y enlaces se arman solos. |
| **`actions`** | `share`, `contact`, `contactInfo` (`whatsapp`, `email`), `wallet`, `donationUrl` | Activa botones debajo de tu bio: modal de **Compartir**, modal de **Contacto** (WhatsApp/Email) y modal de **Saldo / Donaciones**. |
| **`sections`** | `links`, `photos`, `verifiedAccounts`, `interests` | Controla el orden de aparición (`order: 1, 2, 3, 4`) y la visibilidad (`visible: true` o `false`) de cada bloque. |
| **`links`** | `url`, `name`, `description` | Lista de enlaces destacados. La imagen de vista previa se obtiene automáticamente desde OpenGraph. |
| **`photos`** | `src`, `alt` | Galería de fotos. Coloca las imágenes en `public/` y refiérelas desde `/` (ej: `"/galeria/1.jpg"`). |
| **`verifiedAccounts`** | `name`, `label`, `url`, `verified` | Lista de cuentas verificadas. Si se deja vacía (`[]`) y `visible: true`, usa automáticamente las redes de `social`. |
| **`interests`** | `["etiqueta1", "etiqueta2"]` | Lista simple de intereses o temas. |

### Versión Mínima de `src/custom.ts` (Copiar y Pegar)

Si quieres empezar desde cero con lo mínimo indispensable, reemplaza el contenido de **`src/custom.ts`** con esto:

```ts
import type { SiteConfig } from './types';

export const defaultConfig: SiteConfig = {
  meta: {
    lang: "es",
    title: "Tu Nombre",
    description: "Mi página personal de enlaces y perfil.",
    author: "Tu Nombre",
  },
  theme: {
    preset: "midnight",
    custom: {
      background: "#0e0e0e",
      surface: "#0f1423",
      accent: "#009331",
    },
  },
  background: {
    color: "",
    image: "",
    gradient: "",
  },
  avatar: "/profile.png",
  header: {
    showAvatarBackground: true,
    image: "",
  },
  profile: {
    name: "Tu Nombre",
    role: "Tu Profesión o Subtítulo",
    bio: "Una descripción corta sobre ti.",
    verified: true,
  },
  social: {
    github: "tu-usuario",
    instagram: "tu.usuario",
  },
  actions: {
    share: true,
    contact: false,
    wallet: false,
  },
  sections: {
    links: { order: 1, visible: true },
    photos: { order: 2, visible: false },
    verifiedAccounts: { order: 3, visible: false },
    interests: { order: 4, visible: false },
  },
  links: [
    {
      url: "https://ejemplo.com",
      name: "Mi Sitio Web",
      description: "Descripción corta de este enlace.",
    },
  ],
  photos: [],
  verifiedAccounts: [],
  interests: [],
};

export default defaultConfig;
```

### Otros Archivos que Puedes Personalizar

- **Favicons:** Reemplaza los archivos dentro de `public/favicon/` (`favicon.ico`, `favicon-16x16.png`, `favicon-32x32.png`, `apple-touch-icon.png`, `site.webmanifest`).
- **Fuentes:** Modifica `fonts` en [`astro.config.mjs`](astro.config.mjs) (`--title-font` y `--text-font`).

## Comandos

| Comando | Acción |
| :--- | :--- |
| `npm install` | Instala las dependencias |
| `npm run dev` | Inicia el servidor de desarrollo en `localhost:4321` |
| `npm run build` | Genera la compilación de producción en `./dist/` |
| `npm run preview` | Previsualiza la compilación localmente antes de desplegar |

## Estructura del Proyecto

```text
public/
  favicon/         # Favicons y site.webmanifest
  Social/          # Insignia de verificación y recursos sociales
  profile.png      # Imagen de avatar por defecto
src/
  components/
    blocks/        # Bloques atómicos reutilizables (SocialIcon)
    head/          # Metas, OpenGraph, Favicons e imports de Astro Fonts
    header/        # Cabecera, Avatar, ProfileInfo, SocialBar, ActionButtons
    main/          # LinksSection, PhotosSection, VerifiedAccountsSection, InterestsSection
    footer/        # Pie de página con copyright y licencia
  layouts/
    Base.astro     # Layout HTML principal y variables CSS del tema
  pages/
    open-graph/    # Ruta dinámica para imagen OG (astro-og-canvas)
    index.astro    # Página principal
    404.astro      # Minijuego Galaga 404 independiente
  utils/           # Resolución de redes sociales y OpenGraph
  custom.ts        # Variables de configuración para el usuario
  types.ts         # Interfaces TypeScript
```

## Licencia

Copyright (c) 2026 Dany Heredia ([98DANH](https://github.com/98DANH)).

Licenciado bajo **Creative Commons Atribución-NoComercial-SinDerivadas 4.0 Internacional (CC BY-NC-ND 4.0)**. Consulta [`LICENSE`](LICENSE) para más detalles.
