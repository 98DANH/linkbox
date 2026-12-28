# LinkBox

[English](./README.md) | [Español](./README.es.md)

Plantilla rápida, ligera y personalizable tipo **link-in-bio** y perfil personal, inspirada en **Gravatar** y **Linktree**, construida con **Astro** y **CSS vanilla** (nesting nativo, sin frameworks de UI adicionales).

## Características

- **Configuración centralizada:** Edita únicamente [`src/custom.ts`](src/custom.ts) (los tipos TypeScript están separados en [`src/types.ts`](src/types.ts)).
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

## Personalización

1. **Perfil, colores, redes sociales y secciones:** Edita [`src/custom.ts`](src/custom.ts).
2. **Favicons:** Reemplaza los archivos dentro de `public/favicon/` (`favicon.ico`, `favicon-16x16.png`, `favicon-32x32.png`, `apple-touch-icon.png`, `site.webmanifest`).
3. **Foto de perfil y galería:** Coloca tus imágenes en `public/` y refiérelas desde `/` (ej. `"/profile.png"`).
4. **Fuentes:** Modifica `fonts` en [`astro.config.mjs`](astro.config.mjs) (`--title-font` y `--text-font`).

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
