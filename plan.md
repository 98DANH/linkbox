# Plan - Linktree Template Astro

## Visión General
Template tipo Linktree inspirado en Linktree y Gravatar, completamente en Astro sin componentes extras, solo Astro y CSS vanilla con nesting. Estructura atomizada componente por componente.

## Configuración Inicial
- [x] Crear `custom.ts` con variables de configuración (nombre, descripción, redes sociales, etc.)
- [x] Actualizar `astro.config.mjs` con importación de fuentes según documentación reciente de Astro
- [x] Configurar carpeta `public/images/` para imágenes del template (favicons, icons, etc.)

## Estructura de Carpetas
```
src/
  assets/            # Assets generales (CSS, JS, etc.)
  components/
    blocks/          # Componentes reutilizables usados en múltiples secciones
    footer/          # Componente footer y sus subcomponentes
    head/            # Componente head
    header/          # Componente header
    main/            # Componente main
  layouts/           # Layouts principales
    base.astro       # Layout base que importa componentes principales
  pages/             # Páginas del sitio
    index.astro      # Página principal

public/              # Recursos públicos servidos directamente
  images/            # Imágenes del template (favicons, icons, etc.)
    favicon.svg
    social/
      twitter.png
      github.png
      linkedin.png
```

## Plan de Secciones

### 1. Archivo `custom.ts` (Configuración Centralizada)
- [x] Crear `src/custom.ts` con interfaz y variables:
  - `siteName`: nombre del sitio
  - `siteDescription`: descripción
  - `socialLinks`: array de objetos con redes sociales (nombre, url, icono)
  - `primaryColor`: color primario para el diseño
  - `fontFamily`: familia de fuentes
- [x] Exportar configuración por defecto

### 2. `astro.config.mjs` - Configuración de Astro
- [x] Importar definición de configuración desde `./custom`
- [x] Configurar `prefFonts` para fonts del sistema vanilla
- [x] Configurar `css` para estilos vanilla con nesting
- [x] Mantener configuración mínima sin dependencias extras

### 3. Layouts - `src/layouts/Base.astro`
- [x] Crear `Base.astro` que sea la estructura padre
- [x] Importar componentes principales:
  - `Head.astro` (en `<head>`)
  - `Header.astro` (al inicio del body)
  - `Main.astro` (contenido principal)
  - `Footer.astro` (al final del body)
- [x] Paso de variables/props a subcomponentes
- [x] Estructura HTML semántica con nesting de CSS

### 4. Componentes Atómicos

#### 4.1 `src/components/head/Head.astro`
- [x] Meta tags (charset, viewport, description, keywords)
- [x] Título del sitio usando `custom.siteName`
- [x] Enlaces a favicon si es necesario
- [x] Importación de estilos vanilla con variables CSS

#### 4.2 `src/components/header/Header.astro`
- [x] Encabezado de la plantilla tipo Linktree
- [x] Mostrar `custom.siteName` o logo
- [x] Navegación con enlaces de redes sociales dinámicas
- [x] Estilos con nesting vanilla y map() para enlaces

#### 4.3 `src/components/main/Main.astro`
- [x] Área principal con los "links" tipo Linktree
- [x] Mapear `custom.socialLinks` para generar botones dinámicamente usando map()
- [x] Grid flexible con auto-fit para disposición responsiva
- [x] Estilos con nesting vanilla

#### 4.4 `src/components/footer/Footer.astro`
- [x] Pie de página con información de contacto, copyright, etc.
- [x] Importar y usar variables de `custom.ts`
- [x] Mostrar información de `custom.siteDescription`
- [x] Estilos con nesting vanilla

#### 4.5 `src/components/blocks/` - Bloques Reutilizables
Componentes que se usan en múltiples secciones:
- [x] `Button.astro` - Botón de red social con nesting (aunque se usa map() directamente)
- [x] `Divider.astro` - Divisor visual
- [x] Los íconos y enlaces se manejan mediante `defaultConfig.socialLinks` map()

### 5. Página Principal - `src/pages/index.astro`
- [x] Estructura que incluye Header, Main y Footer
- [x] Importar configuración desde `custom.ts`
- [x] Importar componentes: Header, Main, Footer
- [x] Estructura general lista para el template tipo Linktree

### 6. CSS Vanilla con Nesting
- [x] Todos los estilos en archivos `.astro` usando `<style>` tags
- [x] Sintaxis de nesting nativa de CSS ( `&` para anidamiento)
- [x] Variables CSS personalizadas derivadas de `custom.ts` (--primary-color, --font-family, --gap)
- [x] Proven build exitoso y renderizado correcto

### 7. Flujo de Trabajo
- [x] Verificar cada paso antes de pasar al siguiente (builds exitosos)
- [x] Contrastar que los componentes anidan correctamente (verificado en output HTML)
- [x] Probar que la configuración de `custom.ts` se propaga a todos los componentes (usando variables CSS)
- [x] Confirmar que no se mueven archivos sin autorización (solo se crearon nuevos archivos)
- [x] Usar metodologías de actualizaciones recientes de Astro (Astro 7.x compatibilidad - build exitosa)

## Orden de Ejecución Realizado
1. [x] Crear `custom.ts` - base de toda la configuración
2. [x] Actualizar `astro.config.mjs` - configuración de entorno
3. [x] Crear layout `Base.astro` - estructura padre
4. [x] Componentes atómicos: `Head`, `Header`, `Main`, `Footer`
5. [x] Bloques reutilizables en `blocks/` (Button, Divider)
6. [x] Página principal `index.astro`
7. [x] Testing y verificación final - build exitoso y dev server funcionando

## Estado Actual
- Template tipo Linktree/Gravatar en Astro 7.5.0 con CSS vanilla y nesting
- Configuración centralizada en `src/custom.ts` y tipos en `src/types.ts`
- Fuentes de Astro (`Anton` y `Josefin Sans`) y OpenGraph dinámico con `astro-og-canvas`
- Componentes atomizados en `head/`, `header/`, `main/`, `footer/` y `blocks/`

## Próximas Tareas (Publicación como Plantilla Oficial Astro)
1. [x] Crear minijuego estilo **Galaga** independiente en `src/pages/404.astro` (HTML5 `<canvas>` + JS/CSS vanilla, sin dependencias externas)
2. [x] Completar `package.json` (`name`, `description`, `author`, `license`, `repository`, `homepage`, `keywords`)
3. [x] Definir y crear archivo `LICENSE` en la raíz
4. [x] Limpiar archivos legacy sin uso en `src/components/` (`Button.astro`, `Divider.astro`, `SocialLink.astro`)
5. [x] Crear documentación `README` en español e inglés (nombre: **LinkBox**)
6. [ ] Ejecutar `npm run build` y verificar demo en vivo para enviar al catálogo oficial (`astro.build/themes`)
7. [ ] Ampliar botón/modal de **Donaciones (Cartera/Saldo)** para recibir dinero mediante **Mercado Pago**, **PayPal**, **BTC**, etc.