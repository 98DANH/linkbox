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

export interface SiteConfig {
  /** Configuración de etiquetas meta para el <head> */
  meta: SiteMeta;
  /** Configuración del fondo de la página (prioridad: color -> image -> gradient) */
  background: BackgroundConfig;
  /** Ruta de la foto de perfil / avatar (desde `public/`, ej: "/profile.png") */
  avatar: string;
  /** Configuración de la imagen de cabecera de la tarjeta principal */
  header: HeaderBannerConfig;
}
