import type { SiteConfig } from './types';

// ============================================================================
// Edita únicamente los valores de abajo para personalizar tu página.
// ============================================================================

export const defaultConfig: SiteConfig = {
  // --------------------------------------------------------------------------
  // 1. HEAD / METADATOS (SEO y cómo se ve tu enlace al compartirlo)
  // --------------------------------------------------------------------------
  // IMPORTANTE SOBRE LOS FAVICONS:
  // Los archivos de favicon (favicon.ico, favicon-16x16.png, favicon-32x32.png,
  // apple-touch-icon.png, android-chrome-*.png y site.webmanifest) están en la
  // carpeta `public/favicon/` y allí es donde se deben poner o reemplazar.
  meta: {
    lang: "es",
    title: "Mi Template Linktree",
    description: "Un template inspirado en Linktree y Gravatar, hecho con Astro y CSS vanilla",
    keywords: "linktree, gravatar, perfil, enlaces, redes sociales",
    author: "Tu Nombre",
    themeColor: "#3b82f6",
    ogImage: "/profile.png",
    robots: "index, follow",
  },

  // --------------------------------------------------------------------------
  // 2. FONDO DE LA PÁGINA (Estilo Gravatar)
  // --------------------------------------------------------------------------
  // Orden de prioridad automático:
  //   1. `color`    -> Si está definido, se usa color sólido CSS.
  //   2. `image`    -> Si no hay `color`, se usa esta imagen (la raíz "/" es `public/`, ej: "/fondo.jpg").
  //   3. `gradient` -> Si no hay `color` ni `image`, se usa este gradiente CSS.
  // Deja vacío ("") o comenta la opción que no quieras usar.
  background: {
    color: "",
    image: "",
    gradient: "linear-gradient(135deg, #0f172a 0%, #1e293b 100%)",
  },

  // --------------------------------------------------------------------------
  // 3. AVATAR Y CABECERA DE LA TARJETA PRINCIPAL
  // --------------------------------------------------------------------------
  // Foto de perfil (la raíz "/" es `public/`, ej: "/profile.png")
  avatar: "/profile.png",

  // Imagen de cabecera:
  //   - Si `image` tiene una ruta (ej: "/cabecera.jpg", recomendado 1280x288), se muestra esa imagen.
  //   - Si `image` está vacío y `showAvatarBackground` es `true`, se muestra el avatar difuminado con zoom.
  //   - Si `image` está vacío y `showAvatarBackground` es `false`, no se muestra cabecera.
  header: {
    showAvatarBackground: true,
    image: "",
  },
};

export default defaultConfig;
