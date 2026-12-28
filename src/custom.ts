import type { SiteConfig } from './types';

// ============================================================================
// CONFIGURACIÓN DE LINKBOX
// Edita únicamente los valores de abajo para personalizar tu página.
// ============================================================================

export const defaultConfig: SiteConfig = {
  // --------------------------------------------------------------------------
  // 1. HEAD / METADATOS (SEO y vista previa al compartir)
  // --------------------------------------------------------------------------
  // IMPORTANTE SOBRE LOS FAVICONS:
  // Los archivos de favicon (favicon.ico, favicon-16x16.png, favicon-32x32.png,
  // apple-touch-icon.png, android-chrome-*.png y site.webmanifest) están en la
  // carpeta `public/favicon/` y allí es donde se deben poner o reemplazar.
  meta: {
    lang: "es",
    title: "LinkBox",
    description:
      "Plantilla rápida y personalizable tipo Linktree e inspirada en Gravatar, hecha con Astro y CSS vanilla.",
    keywords: "linkbox, linktree, gravatar, astro, perfil, enlaces",
    author: "LinkBox",
    themeColor: "#009331",
    ogImage: "/open-graph/profile.png",
    robots: "index, follow",
  },

  // --------------------------------------------------------------------------
  // 2. TEMA DE COLORES
  // --------------------------------------------------------------------------
  // Opciones de `preset`:
  //   "classic" | "mocha" | "mint" | "mustard" | "midnight" | "molten-gold" | "earth" | "cyber" | "custom"
  theme: {
    preset: "custom",
    custom: {
      background: "#0e0e0e",
      surface: "#0f1423",
      accent: "#009331",
    },
  },

  // --------------------------------------------------------------------------
  // 3. FONDO DE LA PÁGINA
  // --------------------------------------------------------------------------
  // Prioridad automática: `color` -> `image` (desde `public/`) -> `gradient`.
  // Si se dejan vacíos, usa el color `background` del tema.
  background: {
    color: "",
    image: "",
    gradient: "",
  },

  // --------------------------------------------------------------------------
  // 4. AVATAR Y CABECERA
  // --------------------------------------------------------------------------
  avatar: "/profile.png",

  header: {
    showAvatarBackground: true,
    image: "",
  },

  // --------------------------------------------------------------------------
  // 5. DATOS DEL PERFIL (solo `name` es obligatorio)
  // --------------------------------------------------------------------------
  profile: {
    name: "LinkBox",
    role: "Plantilla Link-in-Bio en Astro",
    bio: "Plantilla rápida y personalizable tipo Linktree e inspirada en Gravatar, hecha con Astro y CSS vanilla.",
    verified: true,
  },

  // --------------------------------------------------------------------------
  // 6. REDES SOCIALES (solo usuario o URL; el ícono se asigna automáticamente)
  // --------------------------------------------------------------------------
  social: {
    github: "https://github.com/98DANH/linkbox",
  },

  // --------------------------------------------------------------------------
  // 7. BOTONES DE ACCIÓN
  // --------------------------------------------------------------------------
  actions: {
    share: true,
    contact: false,
    wallet: false,
  },

  // --------------------------------------------------------------------------
  // 8. ORDEN Y VISIBILIDAD DE LAS SECCIONES DEL MAIN
  // --------------------------------------------------------------------------
  sections: {
    links: { order: 1, visible: true },
    photos: { order: 2, visible: false },
    verifiedAccounts: { order: 3, visible: false },
    interests: { order: 4, visible: false },
  },

  // --------------------------------------------------------------------------
  // 9. ENLACES
  // --------------------------------------------------------------------------
  links: [
    {
      url: "https://github.com/98DANH/linkbox#readme",
      name: "Documentación / README",
      description:
        "Guía de instalación, configuración y uso de LinkBox en GitHub.",
    },
  ],

  // --------------------------------------------------------------------------
  // 10. FOTOS, CUENTAS VERIFICADAS E INTERESES (opcionales)
  // --------------------------------------------------------------------------
  photos: [],
  verifiedAccounts: [],
  interests: [],
};

export default defaultConfig;
