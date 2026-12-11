/**
 * Definición de tipos para la configuración del sitio.
 * No es necesario modificar este archivo para personalizar la plantilla.
 */

export interface SiteMeta {
  /** Idioma principal del sitio (ej: "es", "en") */
  lang: string;
  /** Título que aparece en la pestaña del navegador y en Google */
  title: string;
  /** Descripción breve del sitio para buscadores (SEO) */
  description: string;
  /** Palabras clave separadas por coma */
  keywords?: string;
  /** Nombre del autor o propietario del sitio */
  author?: string;
  /** Color de tema para navegadores móviles (ej: "#3b82f6") */
  themeColor?: string;
  /** Ruta o URL de la imagen al compartir el enlace en redes sociales */
  ogImage?: string;
  /** Directivas para robots de búsqueda (ej: "index, follow") */
  robots?: string;
}

export interface BackgroundConfig {
  /**
   * Color sólido de fondo en CSS (ej: "#0f172a", "rgb(15, 23, 42)").
   * Prioridad 1: si tiene valor, se usa este color y se ignoran imagen y gradiente.
   */
  color?: string;
  /**
   * Ruta de la imagen de fondo. En Astro la raíz "/" apunta a la carpeta `public/`.
   * Ejemplo: "/fondo.jpg" carga `public/fondo.jpg`.
   * Prioridad 2: se usa solo si `color` está vacío o no existe.
   */
  image?: string;
  /**
   * Gradiente CSS de fondo (ej: "linear-gradient(135deg, #0f172a 0%, #1e293b 100%)").
   * Prioridad 3: se usa solo si `color` e `image` están vacíos o no existen.
   */
  gradient?: string;
}

export interface HeaderBannerConfig {
  /**
   * Mostrar el fondo del avatar difuminado cuando no hay imagen de cabecera.
   * `true` = muestra el avatar difuminado y con zoom.
   * `false` = no muestra cabecera (solo el fondo de la tarjeta).
   */
  showAvatarBackground: boolean;
  /**
   * Ruta de la imagen de cabecera personalizada (desde `public/`, ej: "/cabecera.jpg").
   * Tamaño recomendado: 1280 x 288 px.
   * Si tiene valor, tiene prioridad sobre `showAvatarBackground`.
   */
  image?: string;
}

export interface ProfileConfig {
  /** Nombre completo mostrado en el perfil (obligatorio) */
  name: string;
  /** Ocupación, profesión o subtítulo (opcional) */
  role?: string;
  /** Ubicación o ciudad (opcional) */
  location?: string;
  /** Descripción o biografía corta (opcional) */
  bio?: string;
  /**
   * Insignia de perfil verificado (opcional).
   * Su comportamiento dependerá de si existen redes sociales configuradas.
   */
  verified?: boolean;
}

export interface SocialLinksConfig {
  /** Usuario de Instagram (sin @) o URL completa (ej: "my.user") */
  instagram?: string;
  /** Usuario de Threads (sin @) o URL completa (ej: "98.danh") */
  threads?: string;
  /** Usuario/ruta de LinkedIn o URL completa (ej: "in/danh98") */
  linkedin?: string;
  /** Usuario de GitHub o URL completa (ej: "98DANH") */
  github?: string;
  /** Usuario de Twitter/X (sin @) o URL completa (ej: "myuser") */
  twitter?: string;
  /** Usuario de Facebook o URL completa */
  facebook?: string;
  /** Usuario de TikTok (sin @) o URL completa */
  tiktok?: string;
  /** Usuario de Twitch o URL completa */
  twitch?: string;
  /** Usuario de Telegram (sin @) o URL completa */
  telegram?: string;
  /** Número de WhatsApp con código de país (sin +) o URL completa */
  whatsapp?: string;
}

export interface ContactInfoConfig {
  /** Número de WhatsApp con código de país (sin +, ej: "5493878000000") */
  whatsapp?: string;
  /** Correo electrónico de contacto */
  email?: string;
}

export interface ActionsConfig {
  /** Mostrar botón "Compartir" (abre modal para compartir en redes o copiar URL) */
  share?: boolean;
  /** Mostrar botón "Contacto" (abre modal con enlaces de WhatsApp y Email) */
  contact?: boolean;
  /** Datos mostrados en el modal de contacto (si `contact` es `true`) */
  contactInfo?: ContactInfoConfig;
  /** Mostrar botón "Saldo / Cartera" (abre modal o enlace de donaciones) */
  wallet?: boolean;
  /** Enlace para donaciones a gusto (ej: PayPal, Cafecito, MercadoPago, etc.) */
  donationUrl?: string;
}

export interface SectionDisplayConfig {
  /** Posición de la sección en el <main> (ej: 1, 2, 3, 4). Menor número aparece primero. */
  order: number;
  /** Mostrar u ocultar la sección (`true` = visible, `false` = oculta) */
  visible: boolean;
}

export interface MainSectionsConfig {
  /** Sección de Enlaces */
  links: SectionDisplayConfig;
  /** Sección de Fotos */
  photos: SectionDisplayConfig;
  /** Sección de Cuentas verificadas */
  verifiedAccounts: SectionDisplayConfig;
  /** Sección de Intereses */
  interests: SectionDisplayConfig;
}

export interface LinkItem {
  /** URL del enlace (la imagen de vista previa se intentará obtener vía OpenGraph) */
  url: string;
  /** Nombre o título del enlace */
  name: string;
  /** Descripción breve del enlace (opcional) */
  description?: string;
}

export interface PhotoItem {
  /** Ruta de la foto desde `public/` (ej: "/galeria/foto1.jpg") o URL */
  src: string;
  /** Texto alternativo / descripción corta de la foto (opcional) */
  alt?: string;
}

export interface VerifiedAccountItem {
  /** Nombre de la plataforma o red (ej: "Threads", "LinkedIn", "GitHub") */
  name: string;
  /** Texto visible del enlace (ej: "threads.net/98.danh") */
  label: string;
  /** URL completa del perfil */
  url: string;
  /** Mostrar insignia de verificado (por defecto `true`) */
  verified?: boolean;
}

export type ThemePreset =
  | "classic"
  | "mocha"
  | "mint"
  | "mustard"
  | "midnight"
  | "molten-gold"
  | "earth"
  | "cyber"
  | "custom";

export interface ThemeColors {
  /** Color de fondo general (Fondo) */
  background: string;
  /** Color de fondo de las tarjetas (Superficie) */
  surface: string;
  /** Color de énfasis para enlaces, botones y bordes (Color de énfasis) */
  accent: string;
}

export interface ThemeConfig {
  /**
   * Tema predefinido de colores estilo Gravatar, o `"custom"` para usar
   * los colores definidos en `custom`.
   */
  preset: ThemePreset;
  /** Colores personalizados (se aplican cuando `preset` es `"custom"`) */
  custom: ThemeColors;
}

export interface SiteConfig {
  /** Configuración de etiquetas meta para el <head> */
  meta: SiteMeta;
  /** Configuración del tema de colores (preset o custom de 3 colores) */
  theme: ThemeConfig;
  /** Configuración del fondo de la página (prioridad: color -> image -> gradient) */
  background: BackgroundConfig;
  /** Ruta de la foto de perfil / avatar (desde `public/`, ej: "/profile.png") */
  avatar: string;
  /** Configuración de la imagen de cabecera de la tarjeta principal */
  header: HeaderBannerConfig;
  /** Datos del perfil principal */
  profile: ProfileConfig;
  /** Redes sociales (solo usuario o URL; el ícono se asigna automáticamente) */
  social?: SocialLinksConfig;
  /** Botones de acción del perfil (Compartir, Contacto, Cartera/Saldo) */
  actions?: ActionsConfig;
  /** Orden y visibilidad de las secciones del <main> (usando CSS Flexbox `order`) */
  sections: MainSectionsConfig;
  /** Lista de enlaces destacados */
  links?: LinkItem[];
  /** Galería de fotos */
  photos?: PhotoItem[];
  /** Cuentas verificadas (si se deja vacío, puede usar las redes de `social`) */
  verifiedAccounts?: VerifiedAccountItem[];
  /** Lista de intereses o etiquetas (ej: ["ciclismo", "desarrollo web"]) */
  interests?: string[];
}
