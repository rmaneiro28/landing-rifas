# Sorteos Do Alves - Aplicación React

Esta es la versión migrada a React + TailwindCSS de la aplicación web original de Sorteos Do Alves.

## 🚀 Características

- **React 18** con hooks modernos
- **TailwindCSS** para estilos responsivos
- **React Router** para navegación entre páginas
- **shadcn/ui** para componentes de interfaz
- **Lucide React** para iconos
- **Responsive Design** optimizado para móvil y escritorio

## 📁 Estructura del Proyecto

```
src/
├── components/
│   ├── ui/           # Componentes de shadcn/ui
│   ├── Header.jsx    # Componente de navegación
│   └── Footer.jsx    # Componente de pie de página
├── pages/
│   ├── Home.jsx      # Página principal
│   ├── ComprarBoletos.jsx  # Página de compra
│   ├── Verificador.jsx     # Verificador de boletos
│   └── Contacto.jsx        # Página de contacto
├── assets/           # Imágenes y recursos estáticos
├── App.jsx          # Componente principal con routing
├── App.css          # Estilos personalizados
└── main.jsx         # Punto de entrada
```

## 🎨 Páginas Implementadas

### 1. Página Principal (/)
- Información del sorteo KLR 650
- Sección de rifas disponibles
- Cuentas de pago (Banesco y Zelle)
- Funcionalidad de copiar al portapapeles

### 2. Comprar Boletos (/comprar-boletos)
- Selector de cantidad de boletos
- Calculadora de precios (USD y Bs.S)
- Formulario de datos personales
- Selección de método de pago
- Subida de comprobante de pago

### 3. Verificador (/verificador)
- Búsqueda de boletos por número
- Simulación de resultados de búsqueda
- Información sobre el proceso

### 4. Contacto (/contacto)
- Enlace directo a WhatsApp
- Formulario de contacto
- Información de contacto

## 🛠️ Instalación y Uso

### Prerrequisitos
- Node.js 18+ 
- pnpm (recomendado) o npm

### Instalación
```bash
# Clonar el repositorio
cd sorteos-do-alves-react

# Instalar dependencias
pnpm install

# Iniciar servidor de desarrollo
pnpm run dev

# Construir para producción
pnpm run build
```

### Scripts Disponibles
- `pnpm run dev` - Servidor de desarrollo
- `pnpm run build` - Construir para producción
- `pnpm run preview` - Vista previa de la build
- `pnpm run lint` - Linter de código

## 🎯 Funcionalidades Implementadas

### Interactividad
- ✅ Navegación entre páginas con React Router
- ✅ Selector de cantidad de boletos con cálculo automático
- ✅ Cambio entre métodos de pago
- ✅ Funcionalidad de copiar al portapapeles
- ✅ Búsqueda de boletos (simulada)
- ✅ Formularios con validación básica
- ✅ Subida de archivos para comprobantes

### Diseño Responsivo
- ✅ Adaptado para móviles y tablets
- ✅ Navegación responsive
- ✅ Grid layouts adaptativos
- ✅ Botones y formularios optimizados para touch

### Estilos
- ✅ Colores vinotinto (#800000) mantenidos del diseño original
- ✅ Tipografía Montserrat
- ✅ Efectos hover y transiciones
- ✅ Sombras y bordes redondeados
- ✅ Iconos de Lucide React

## 🔧 Tecnologías Utilizadas

- **React 18** - Framework de JavaScript
- **Vite** - Build tool y dev server
- **TailwindCSS** - Framework de CSS utility-first
- **React Router DOM** - Routing para SPA
- **shadcn/ui** - Componentes de interfaz
- **Lucide React** - Librería de iconos
- **ESLint** - Linter de código

## 📱 Compatibilidad

- ✅ Chrome/Chromium 90+
- ✅ Firefox 88+
- ✅ Safari 14+
- ✅ Edge 90+
- ✅ Dispositivos móviles iOS/Android

## 🚀 Despliegue

La aplicación está lista para ser desplegada en cualquier servicio de hosting estático como:
- Vercel
- Netlify
- GitHub Pages
- Firebase Hosting

## 📝 Notas de Migración

### Cambios Principales
1. **HTML → JSX**: Convertido toda la estructura HTML a componentes React
2. **CSS → TailwindCSS**: Migrados todos los estilos a clases de Tailwind
3. **JavaScript → React Hooks**: Convertida la lógica JavaScript a hooks de React
4. **Routing**: Implementado React Router para navegación SPA
5. **Componentes**: Modularizado en componentes reutilizables

### Mejoras Implementadas
- Mejor organización del código
- Componentes reutilizables
- Estado reactivo con hooks
- Mejor rendimiento con React
- Estilos más mantenibles con Tailwind
- Mejor experiencia de desarrollo

## 🤝 Contribución

Para contribuir al proyecto:
1. Fork el repositorio
2. Crea una rama para tu feature
3. Commit tus cambios
4. Push a la rama
5. Abre un Pull Request

## 📄 Licencia

Este proyecto mantiene la licencia del proyecto original.

