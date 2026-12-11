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
  // 2. TEMA DE COLORES (Estilo Gravatar: presets o 3 colores personalizados)
  // --------------------------------------------------------------------------
  // Opciones de `preset`:
  //   "classic" | "mocha" | "mint" | "mustard" | "midnight" | "molten-gold" | "earth" | "cyber" | "custom"
  // Si eliges `"custom"`, se usan los 3 colores de abajo.
  theme: {
    preset: "custom",
    custom: {
      background: "#0e0e0e",
      surface: "#0f1423",
      accent: "#009331",
    },
  },

  // --------------------------------------------------------------------------
  // 3. FONDO DE LA PÁGINA (Estilo Gravatar)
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

  // --------------------------------------------------------------------------
  // 4. DATOS DEL PERFIL
  // --------------------------------------------------------------------------
  // Solo `name` es obligatorio; el resto de los campos son opcionales.
  profile: {
    name: "Dany Heredia",
    role: "Project Management & Programador Web",
    location: "San Ramón de la Nueva Orán",
    bio: "Una agenda, un poco de conocimiento y muchos proyectos por hacer.",
    verified: true,
  },

  // --------------------------------------------------------------------------
  // 5. REDES SOCIALES
  // --------------------------------------------------------------------------
  // Solo escribe tu usuario (sin @) o la URL completa según la red.
  // El ícono y el enlace se arman automáticamente. Deja vacío ("") o borra
  // las que no uses; si hay al menos una, se habilita la barra social.
  social: {
    threads: "98.danh",
    linkedin: "in/danh98",
    github: "98DANH",
    instagram: "",
    twitter: "",
    facebook: "",
    tiktok: "",
    twitch: "",
    telegram: "",
    whatsapp: "",
  },

  // --------------------------------------------------------------------------
  // 6. BOTONES DE ACCIÓN (Compartir, Contacto y Cartera / Saldo)
  // --------------------------------------------------------------------------
  // Cada botón aparece solo si su booleano está en `true`.
  actions: {
    share: true,
    contact: true,
    contactInfo: {
      whatsapp: "",
      email: "",
    },
    wallet: false,
    donationUrl: "",
  },

  // --------------------------------------------------------------------------
  // 7. ORDEN Y VISIBILIDAD DE LAS SECCIONES DEL MAIN
  // --------------------------------------------------------------------------
  // Cambia `order` (1, 2, 3, 4...) para reordenar las secciones y `visible`
  // (`true` / `false`) para mostrarlas u ocultarlas.
  sections: {
    links: { order: 1, visible: true },
    photos: { order: 2, visible: true },
    verifiedAccounts: { order: 3, visible: true },
    interests: { order: 4, visible: true },
  },

  // --------------------------------------------------------------------------
  // 8. ENLACES (Sección `links`)
  // --------------------------------------------------------------------------
  // Solo necesitas `url`, `name` y `description`. La imagen de vista previa
  // se cargará automáticamente desde los metadatos OpenGraph del enlace.
  links: [
    {
      url: "https://zentarunning.com",
      name: "Zenta Running Team",
      description: "Somos un club de corredores nacido en San Ramón de la Nueva Orán, en el corazón del Valle del Zenta.",
    },
  ],

  // --------------------------------------------------------------------------
  // 9. FOTOS (Sección `photos`)
  // --------------------------------------------------------------------------
  // Lista de imágenes para la galería. La raíz "/" apunta a `public/`.
  photos: [
    {
      src: "/profile.png",
      alt: "Foto de ejemplo",
    },
  ],

  // --------------------------------------------------------------------------
  // 10. CUENTAS VERIFICADAS (Sección `verifiedAccounts`)
  // --------------------------------------------------------------------------
  // Si lo dejas vacío ([]), al renderizar puede tomar automáticamente las redes
  // que configuraste arriba en la sección `social`.
  verifiedAccounts: [
    {
      name: "Threads",
      label: "threads.net/98.danh",
      url: "https://www.threads.net/@98.danh",
      verified: true,
    },
    {
      name: "LinkedIn",
      label: "linkedin.com/in/danh98",
      url: "https://www.linkedin.com/in/danh98",
      verified: true,
    },
    {
      name: "GitHub",
      label: "github.com/98DANH",
      url: "https://github.com/98DANH",
      verified: true,
    },
  ],

  // --------------------------------------------------------------------------
  // 11. INTERESES (Sección `interests`)
  // --------------------------------------------------------------------------
  // Lista simple de etiquetas con tus temas o pasatiempos.
  interests: [
    "ejecutándose",
    "ciclismo",
    "project management",
    "desarrollo web",
    "electronics",
  ],
};

export default defaultConfig;
