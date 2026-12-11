// @ts-check
import { defineConfig } from 'astro/config';
import { defaultConfig } from './src/custom';

// Configuración simple sin spreading problemático
export default defineConfig({
  // Configurar fuentes según documentación reciente de Astro
  prefFonts: {
    sans: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif",
    serif: "Georgia, 'Times New Roman', Times, serif",
    mono: "'Courier New', Courier, monospace",
  },
  
  // Configuración CSS personalizada
  css: [],
  
  // Heredar configuración personalizada
  customConfig: defaultConfig,
});
