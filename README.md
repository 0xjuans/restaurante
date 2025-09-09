# 🍔 BurgerHouse - Restaurante con React Router

Una aplicación web moderna para un restaurante de hamburguesas, construida con **React 19** y **React Router DOM v7**, diseñada específicamente para demostrar el uso profesional del sistema de enrutamiento de React.

## 🎯 Objetivo del Proyecto

Este proyecto fue creado con el propósito de **enseñar y demostrar React Router** de manera práctica y profesional. Cada aspecto de la navegación, estructura de rutas y patrones de enrutamiento ha sido implementado siguiendo las mejores prácticas actuales.

## 🚀 Tecnologías Utilizadas

- **React 19** - Framework de JavaScript
- **React Router DOM v7** - Sistema de enrutamiento
- **Bootstrap 5** - Framework CSS
- **React Bootstrap** - Componentes UI
- **FontAwesome** - Iconografía
- **CSS3** - Estilos personalizados
- **Google Maps** - Integración de mapas

## 📁 Estructura del Proyecto

```
restaurante/
├── public/
│   ├── index.html
│   ├── favicon.ico
│   └── manifest.json
├── src/
│   ├── components/
│   │   ├── layout/
│   │   │   ├── Navbar.jsx      # Navegación principal
│   │   │   └── Footer.jsx      # Pie de página
│   │   └── common/            # Componentes reutilizables
│   ├── pages/
│   │   ├── Home.jsx           # Página de inicio
│   │   ├── Menu.jsx           # Menú del restaurante
│   │   ├── About.jsx          # Acerca de nosotros
│   │   ├── Location.jsx       # Ubicación y mapa
│   │   └── Contact.jsx        # Contacto y reservaciones
│   ├── data/
│   │   └── menuData.jsx       # Datos del menú
│   ├── assets/
│   │   └── img/              # Imágenes del proyecto
│   ├── styles/               # Estilos adicionales
│   ├── App.jsx               # Configuración principal de rutas
│   ├── App.css              # Estilos globales
│   └── index.js             # Punto de entrada (importa App.jsx)
├── package.json
└── README.md
```

## 🛣️ Sistema de Rutas con React Router

### 1. Configuración Básica

```javascript
// App.jsx - Configuración principal
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';

function App() {
  return (
    <Router>
      <div className="App">
        <Navbar />
        <main>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/menu" element={<Menu />} />
            <Route path="/about" element={<About />} />
            <Route path="/location" element={<Location />} />
            <Route path="/contact" element={<Contact />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </Router>
  );
}
```

### 2. Componentes de React Router Utilizados

#### `BrowserRouter` (Router)
- **Propósito**: Contenedor principal que habilita el enrutamiento
- **Uso**: Envuelve toda la aplicación
- **Característica**: Utiliza la API de History del navegador

#### `Routes`
- **Propósito**: Contenedor que define el conjunto de rutas
- **Uso**: Reemplaza el antiguo `Switch` de versiones anteriores
- **Característica**: Solo renderiza la primera ruta que coincida

#### `Route`
- **Propósito**: Define una ruta individual y su componente asociado
- **Propiedades principales**:
  - `path`: La URL que activa esta ruta
  - `element`: El componente a renderizar

### 3. Navegación con Hooks y Componentes

#### Hook `useLocation`
```javascript
import { useLocation } from 'react-router-dom';

const Navbar = () => {
  const location = useLocation();
  
  // Destacar el enlace activo según la ruta actual
  const isActive = (path) => location.pathname === path;
  
  return (
    <Nav.Link className={isActive('/menu') ? 'active' : ''}>
      Menú
    </Nav.Link>
  );
};
```

#### Componente `Link` vs `NavLink`
```javascript
import { Link } from 'react-router-dom';
import { LinkContainer } from 'react-router-bootstrap';

// Navegación básica
<Link to="/menu">Ver Menú</Link>

// Integración con React Bootstrap
<LinkContainer to="/menu">
  <Nav.Link>Menú</Nav.Link>
</LinkContainer>
```

#### Hook `useNavigate`
```javascript
import { useNavigate } from 'react-router-dom';

const Contact = () => {
  const navigate = useNavigate();
  
  const handleFormSubmit = () => {
    // Lógica del formulario
    // Navegación programática después del envío
    navigate('/thank-you');
  };
};
```

## 🎨 Características de Diseño

### Paleta de Colores Profesional
```css
:root {
  --primary-color: #D32F2F;      /* Rojo elegante */
  --secondary-color: #FF6B35;    /* Naranja vibrante */
  --accent-color: #FFC107;       /* Amarillo dorado */
  --dark-color: #2C2C2C;         /* Gris oscuro */
  --light-color: #F5F5F5;        /* Gris claro */
}
```

### Funcionalidades Implementadas

1. **Navegación Responsiva**
   - Navbar que se adapta a diferentes tamaños de pantalla
   - Estados activos basados en la ruta actual
   - Efectos de hover y transiciones suaves

2. **Páginas Dinámicas**
   - **Home**: Hero section con video, productos destacados
   - **Menu**: Sistema de categorías interactivo
   - **About**: Historia del restaurante y equipo
   - **Location**: Mapa integrado de Google Maps
   - **Contact**: Formularios interactivos

3. **Efectos Visuales**
   - Animaciones CSS personalizadas
   - Efectos hover en tarjetas y botones
   - Transiciones suaves entre páginas
   - Loading states y feedback visual

## 🔧 Instalación y Ejecución

### Prerrequisitos
- Node.js 18 o superior
- npm o yarn

### Pasos de Instalación

1. **Clonar o descargar el proyecto**
```bash
cd restaurante
```

2. **Instalar dependencias**
```bash
npm install
```

3. **Ejecutar en modo desarrollo**
```bash
npm start
```

4. **Abrir en el navegador**
```
http://localhost:3000
```

### Scripts Disponibles

```bash
# Desarrollo
npm start           # Inicia el servidor de desarrollo

# Producción
npm run build       # Construye la aplicación para producción

# Testing
npm test           # Ejecuta las pruebas

# Análisis del bundle
npm run analyze    # Analiza el tamaño del bundle
```

## 📚 Conceptos de React Router Demostrados

### 1. **Enrutamiento Básico**
- Configuración de rutas principales
- Navegación entre páginas
- Manejo de rutas no encontradas (404)

### 2. **Estados de Navegación**
- Detección de rutas activas
- Estilos condicionales basados en la ruta
- Indicadores visuales de navegación

### 3. **Integración con Bibliotecas**
- React Bootstrap para componentes UI
- FontAwesome para iconografía
- Google Maps para ubicación

### 4. **Mejores Prácticas**
- Separación de componentes por funcionalidad
- Estructura de carpetas clara y escalable
- Reutilización de componentes
- Manejo de estados globales

## 🎓 Aspectos Educativos

### ¿Por qué React Router?

1. **Navegación SPA**: Permite crear aplicaciones de una sola página con múltiples vistas
2. **SEO Friendly**: URLs limpias y navegables
3. **Experiencia de Usuario**: Navegación fluida sin recargas de página
4. **Mantenibilidad**: Código organizado y escalable

### Patrones Implementados

1. **Layout Components**: Navbar y Footer reutilizables
2. **Page Components**: Páginas independientes y modulares
3. **Conditional Rendering**: Contenido dinámico basado en rutas
4. **Responsive Design**: Adaptación a diferentes dispositivos

## 🌟 Características Destacadas

### Navegación Intuitiva
- **Navbar fijo** con efectos de scroll
- **Enlaces activos** que se destacan visualmente
- **Navegación responsive** para móviles

### Diseño Profesional
- **Paleta de colores** cuidadosamente seleccionada
- **Tipografía** clara y legible
- **Espaciado** consistente y armonioso
- **Animaciones** suaves y profesionales

### Contenido Relevante
- **Menú completo** con categorías organizadas
- **Información del restaurante** completa
- **Formulario de contacto** funcional
- **Mapa de ubicación** integrado

## 🚀 Posibles Extensiones

### Funcionalidades Avanzadas que se Podrían Agregar:

1. **Rutas Anidadas**
```javascript
<Route path="/menu" element={<Menu />}>
  <Route path="burgers" element={<Burgers />} />
  <Route path="drinks" element={<Drinks />} />
</Route>
```

2. **Parámetros Dinámicos**
```javascript
<Route path="/menu/:category/:id" element={<ProductDetail />} />
```

3. **Rutas Protegidas**
```javascript
<Route path="/admin" element={
  <ProtectedRoute>
    <AdminPanel />
  </ProtectedRoute>
} />
```

4. **Query Parameters**
```javascript
// /menu?category=burgers&sort=price
const searchParams = useSearchParams();
```

5. **Lazy Loading**
```javascript
const LazyComponent = lazy(() => import('./Component'));
```

## 🎯 Objetivos de Aprendizaje Alcanzados

✅ **Configuración básica** de React Router  
✅ **Navegación entre páginas** sin recargar  
✅ **Detección de rutas activas**  
✅ **Integración con bibliotecas** de UI  
✅ **Estructura de proyecto** escalable  
✅ **Responsive design** con navegación adaptiva  
✅ **Mejores prácticas** de desarrollo
