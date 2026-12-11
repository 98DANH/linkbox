// Configuración centralizada para el template tipo Linktree
// Todas las variables aquí se propagan a los componentes mediante Astro.props o importación directa

/**
 * Interfaz de configuración del sitio
 */
export interface SiteConfig {
  siteName: string
  siteDescription: string
  primaryColor: string
  fontFamily: string
  socialLinks: SocialLink[]
}

/**
 * Interfaz para enlaces de redes sociales
 */
export interface SocialLink {
  name: string // Nombre de la red (ej: "Twitter", "GitHub", etc.)
  url: string // URL del perfil
  icon: string // Nombre del ícono o clase CSS
}

/**
 * Configuración por defecto del sitio
 */
export const defaultConfig: SiteConfig = {
  siteName: "Mi Template Linktree",
  siteDescription: "Un template inspirado en Linktree y Gravatar, hecho con Astro y CSS vanilla",
  primaryColor: "#3b82f6",
  fontFamily: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif",
  socialLinks: [
    {
      name: "Twitter",
      url: "https://twitter.com",
      icon: "t",
    },
    {
      name: "GitHub",
      url: "https://github.com",
      icon: "g",
    },
    {
      name: "LinkedIn",
      url: "https://linkedin.com",
      icon: "l",
    },
  ],
}

// Exportar configuración por defecto (puede ser sobrescrita por variables de entorno si se desea)
export default defaultConfig
