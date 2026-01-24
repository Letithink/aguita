# 📁 Estructura del Proyecto Steadfast Spiral

## 🎯 Descripción General
Este es un proyecto **Astro** con **Tailwind CSS** y **React**, diseñado como un sitio web moderno para una empresa de tecnología (Indra). El proyecto utiliza **pnpm** como gestor de paquetes.

---

## 📦 Estructura Raíz

```
steadfast-spiral/
├── .astro/                 # Caché y configuración de Astro
├── .git/                   # Control de versiones Git
├── .gitignore             # Archivos ignorados por Git
├── .vscode/               # Configuración de VS Code
├── node_modules/          # Dependencias instaladas
├── public/                # Archivos estáticos públicos
├── src/                   # Código fuente principal
├── astro.config.mjs       # Configuración de Astro
├── tailwind.config.mjs    # Configuración de Tailwind CSS
├── tsconfig.json          # Configuración de TypeScript
├── package.json           # Dependencias del proyecto
├── pnpm-lock.yaml         # Lock file de pnpm
└── README.md              # Documentación del proyecto
```

---

## 🎨 Carpeta `/src` - Código Fuente

### 📂 `src/assets/`
**Propósito:** Almacenar recursos estáticos como imágenes, iconos, fuentes y otros archivos multimedia.
- Imágenes optimizadas
- SVG e iconos
- Archivos de fuentes personalizadas
- Videos o GIFs

---

### 🧩 `src/components/`
**Propósito:** Componentes reutilizables del proyecto organizados por funcionalidad.

#### Subcarpetas y archivos:

**`components/footer/`** - Componentes del pie de página
- `Footer.astro` - Componente principal del footer con: navegación, contacto, enlaces legales, copyright

**`components/header/`** - Componentes de la navegación superior
- `Header.astro` - Componente principal del header
- `NavLink.astro` - Enlaces de navegación individuales
- `NavDropdown.astro` - Menús desplegables de escritorio
- `MobileNav.astro` - Navegación móvil
- `MobileNavDropdown.astro` - Menús desplegables móviles
- `SiteLogo.astro` - Logo del sitio (Indra)
- `StockInfo.astro` - Información de cotización en bolsa

**`components/sections/`** - Secciones principales de páginas
- `Hero.astro` - Sección hero/banner principal
- `SpecialProjectsGrid.astro` - Grid de proyectos especiales
- `ResponsiveSpecialProjectCard.astro` - Tarjeta de proyecto responsiva

**`components/ui/`** - Componentes de interfaz reutilizables
- Botones, tarjetas, modales, etc. (UI genéricos)

**`Githeader.astro`** - Componente adicional del header (probablemente integración con GitHub)

---

### ⚙️ `src/config/`
**Propósito:** Archivos de configuración y datos de la aplicación.

- `headerData.json.ts` - Datos de configuración del header (enlaces, menús, etc.)

---

### 📊 `src/data/`
**Propósito:** Archivos de datos estáticos que se usan en el sitio.

- `SpecialProjects.ts` - Información de proyectos especiales (probablemente array de objetos)

---

### 🎭 `src/layouts/`
**Propósito:** Layouts (plantillas) reutilizables para diferentes tipos de páginas.

- `BaseLayout.astro` - Layout base con estructura HTML general
- `Layout.astro` - Layout por defecto estándar
- `PageLayout.astro` - Layout para páginas de contenido
- `ArticleLayout.astro` - Layout especializado para artículos/blog

---

### 📄 `src/pages/`
**Propósito:** Páginas principales del sitio (Astro convierte esto en rutas automáticamente).

- `index.astro` - Página principal del sitio (`/`)

**`pages/grupo/`** - Sección "Grupo"
- `index.astro` - Página principal del grupo (`/grupo`)

**`pages/actualidad/`** - Sección "Actualidad" (noticias)
- (Contiene archivos de artículos/noticias)

---

### 🎬 `src/sections/`
**Propósito:** Componentes de secciones completas (alternativa a components/).

- `SpecialProjectCard.astro` - Tarjeta individual de proyecto
- `SpecialProjectsGrid.astro` - Grid que contiene múltiples tarjetas

---

### 🎨 `src/styles/`
**Propósito:** Hojas de estilos globales y personalizadas.

- `global.css` - Estilos globales CSS (variables, resets, estilos base)

---

## ⚙️ Archivos de Configuración

### `astro.config.mjs`
Configuración principal de Astro:
- Integración con React
- Rutas y aliases
- Opciones de build
- Configuración de output

### `tailwind.config.mjs`
Configuración de Tailwind CSS:
- Tema personalizado (colores, fuentes, etc.)
- Extensiones de utilidades
- Plugins

### `tsconfig.json`
Configuración de TypeScript:
- Tipos de JavaScript
- Paths y aliases
- Opciones de compilación

### `package.json`
Metadata del proyecto y dependencias:
```json
{
  "name": "steadfast-spiral",
  "type": "module",
  "version": "0.0.1",
  "scripts": {
    "dev": "astro dev",        // Inicia servidor de desarrollo
    "build": "astro build",    // Construye para producción
    "preview": "astro preview" // Previsualiza el build
  },
  "dependencies": {
    "astro": "^5.16.12",           // Framework Astro
    "tailwindcss": "^4.1.18",      // CSS framework
    "react": "^19.2.3",            // Librería de componentes
    "@astrojs/react": "^4.4.2",    // Integración Astro-React
    "lucide-react": "^0.562.0"     // Librería de iconos
  }
}
```

---

## 🚀 Flujo de Trabajo

### Inicio del proyecto:
```bash
pnpm install      # Instala dependencias
pnpm dev          # Inicia servidor en localhost:4321
pnpm build        # Genera versión producción en dist/
pnpm preview      # Previsualiza el build
```

### Navegación de rutas:
- `/` → `pages/index.astro`
- `/grupo` → `pages/grupo/index.astro`
- `/actualidad` → `pages/actualidad/`

---

## 💡 Convenciones de Proyecto

| Elemento | Ubicación | Descripción |
|----------|-----------|-------------|
| Componentes reutilizables | `src/components/` | Partes pequeñas y modulares |
| Secciones grandes | `src/sections/` | Combinan múltiples componentes |
| Datos estáticos | `src/data/` | Arrays, objetos de información |
| Estilos globales | `src/styles/` | CSS que afecta todo el sitio |
| Recursos | `src/assets/` | Imágenes, fuentes, iconos |
| Layouts | `src/layouts/` | Estructuras de página reutilizables |
| Páginas | `src/pages/` | Rutas del sitio |

---

## 🎯 Propósito del Sitio

Este es un sitio corporativo para **Indra**, una empresa de:
- ✈️ Defensa y aviación
- 🛰️ Tecnología espacial
- 🚗 Movilidad
- 🧠 IA y tecnología transformadora
- 💼 Consultoría digital (Minsait)

El sitio incluye:
- Información sobre el grupo empresarial
- Secciones de negocios
- Información de accionistas
- Transparencia corporativa
- Blog y prensa
- Contacto y ubicaciones

---

## 📝 Notas Importantes

- **Framework:** Astro para SSG/SSR estático y rápido
- **Styling:** Tailwind CSS para diseño responsivo
- **Componentes dinámicos:** React para funcionalidad interactiva
- **Lenguaje:** TypeScript para type-safety
- **Gestión de paquetes:** pnpm (más rápido y eficiente que npm)

