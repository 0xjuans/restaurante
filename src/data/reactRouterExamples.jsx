// ==========================================
// EJEMPLOS EDUCATIVOS DE REACT ROUTER
// ==========================================
// Este archivo contiene ejemplos prácticos y patrones avanzados 
// de React Router para propósitos educativos

import React, { lazy, Suspense, useState, useEffect } from 'react';
import {
  BrowserRouter as Router,
  Routes,
  Route,
  Link,
  NavLink,
  Navigate,
  Outlet,
  useParams,
  useNavigate,
  useLocation,
  useSearchParams,
  createSearchParams,
  useOutletContext
} from 'react-router-dom';

// ==========================================
// 1. RUTAS BÁSICAS Y NAVEGACIÓN
// ==========================================

// Ejemplo básico de configuración de rutas
const BasicRoutingExample = () => {
  return (
    <Router>
      <nav>
        <Link to="/">Inicio</Link>
        <Link to="/about">Acerca de</Link>
        <Link to="/contact">Contacto</Link>
      </nav>
      
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/contact" element={<Contact />} />
        {/* Ruta 404 - debe ir al final */}
        <Route path="*" element={<NotFound />} />
      </Routes>
    </Router>
  );
};

// ==========================================
// 2. RUTAS ANIDADAS CON OUTLET
// ==========================================

// Layout principal con rutas anidadas
const Layout = () => {
  return (
    <div>
      <header>
        <nav>
          <NavLink 
            to="/dashboard" 
            className={({ isActive }) => isActive ? 'active' : ''}
          >
            Dashboard
          </NavLink>
          <NavLink to="/dashboard/users">Usuarios</NavLink>
          <NavLink to="/dashboard/settings">Configuración</NavLink>
        </nav>
      </header>
      
      <main>
        {/* Aquí se renderizan las rutas hijas */}
        <Outlet />
      </main>
    </div>
  );
};

// Configuración de rutas anidadas
const NestedRoutingExample = () => {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route index element={<Dashboard />} />
          <Route path="dashboard" element={<Dashboard />} />
          <Route path="dashboard/users" element={<Users />} />
          <Route path="dashboard/users/:userId" element={<UserDetail />} />
          <Route path="dashboard/settings" element={<Settings />} />
        </Route>
      </Routes>
    </Router>
  );
};

// ==========================================
// 3. PARÁMETROS DINÁMICOS EN RUTAS
// ==========================================

// Componente que usa parámetros de ruta
const UserDetail = () => {
  const { userId } = useParams();
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Simular carga de datos del usuario
    const fetchUser = async () => {
      try {
        // const response = await fetch(`/api/users/${userId}`);
        // const userData = await response.json();
        
        // Simulación
        const userData = {
          id: userId,
          name: `Usuario ${userId}`,
          email: `user${userId}@example.com`
        };
        
        setUser(userData);
      } catch (error) {
        console.error('Error loading user:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchUser();
  }, [userId]);

  if (loading) return <div>Cargando usuario...</div>;
  if (!user) return <div>Usuario no encontrado</div>;

  return (
    <div>
      <h2>Detalles del Usuario</h2>
      <p>ID: {user.id}</p>
      <p>Nombre: {user.name}</p>
      <p>Email: {user.email}</p>
    </div>
  );
};

// ==========================================
// 4. NAVEGACIÓN PROGRAMÁTICA
// ==========================================

const ProgrammaticNavigationExample = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({ name: '', email: '' });

  const handleSubmit = (e) => {
    e.preventDefault();
    
    // Procesar formulario...
    console.log('Datos enviados:', formData);
    
    // Navegar después del envío exitoso
    navigate('/success', {
      state: { message: 'Formulario enviado exitosamente' },
      replace: true // Reemplaza la entrada actual en el historial
    });
  };

  const handleCancel = () => {
    // Navegar hacia atrás
    navigate(-1);
  };

  return (
    <div>
      <h2>Formulario de Contacto</h2>
      <form onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="Nombre"
          value={formData.name}
          onChange={(e) => setFormData({...formData, name: e.target.value})}
        />
        <input
          type="email"
          placeholder="Email"
          value={formData.email}
          onChange={(e) => setFormData({...formData, email: e.target.value})}
        />
        <button type="submit">Enviar</button>
        <button type="button" onClick={handleCancel}>Cancelar</button>
      </form>
    </div>
  );
};

// ==========================================
// 5. QUERY PARAMETERS Y FILTROS
// ==========================================

const SearchWithFilters = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const location = useLocation();
  
  // Obtener valores actuales de los parámetros
  const query = searchParams.get('q') || '';
  const category = searchParams.get('category') || 'all';
  const sortBy = searchParams.get('sort') || 'name';

  const handleSearch = (newQuery) => {
    setSearchParams(prev => {
      const newParams = new URLSearchParams(prev);
      if (newQuery) {
        newParams.set('q', newQuery);
      } else {
        newParams.delete('q');
      }
      return newParams;
    });
  };

  const handleFilterChange = (filterType, value) => {
    setSearchParams(prev => {
      const newParams = new URLSearchParams(prev);
      newParams.set(filterType, value);
      return newParams;
    });
  };

  const clearFilters = () => {
    setSearchParams({});
  };

  return (
    <div>
      <h2>Búsqueda y Filtros</h2>
      
      {/* Buscador */}
      <input
        type="text"
        placeholder="Buscar productos..."
        value={query}
        onChange={(e) => handleSearch(e.target.value)}
      />

      {/* Filtros */}
      <select
        value={category}
        onChange={(e) => handleFilterChange('category', e.target.value)}
      >
        <option value="all">Todas las categorías</option>
        <option value="electronics">Electrónicos</option>
        <option value="clothing">Ropa</option>
        <option value="books">Libros</option>
      </select>

      <select
        value={sortBy}
        onChange={(e) => handleFilterChange('sort', e.target.value)}
      >
        <option value="name">Por nombre</option>
        <option value="price">Por precio</option>
        <option value="date">Por fecha</option>
      </select>

      <button onClick={clearFilters}>Limpiar filtros</button>

      {/* URL actual para debugging */}
      <p>URL actual: {location.pathname + location.search}</p>
      
      {/* Resultados simulados */}
      <div>
        <h3>Resultados</h3>
        <p>Búsqueda: "{query}"</p>
        <p>Categoría: {category}</p>
        <p>Ordenar por: {sortBy}</p>
      </div>
    </div>
  );
};

// ==========================================
// 6. PROTECCIÓN DE RUTAS CON AUTENTICACIÓN
// ==========================================

// Simulación de contexto de autenticación
const AuthContext = React.createContext();

const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Simular verificación de autenticación
    const checkAuth = () => {
      const token = localStorage.getItem('token');
      if (token) {
        // Simular usuario autenticado
        setUser({ id: 1, name: 'Usuario', role: 'user' });
      }
      setLoading(false);
    };

    checkAuth();
  }, []);

  const login = (credentials) => {
    // Simular login
    const user = { id: 1, name: credentials.username, role: 'user' };
    setUser(user);
    localStorage.setItem('token', 'fake-token');
    return Promise.resolve(user);
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem('token');
  };

  const value = {
    user,
    loading,
    login,
    logout,
    isAuthenticated: !!user
  };

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
};

// Hook personalizado para usar el contexto de autenticación
const useAuth = () => {
  const context = React.useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};

// Componente de ruta protegida
const ProtectedRoute = ({ children, requiredRole }) => {
  const { user, loading } = useAuth();
  const location = useLocation();

  if (loading) {
    return <div>Cargando...</div>;
  }

  if (!user) {
    // Redirigir al login guardando la ubicación actual
    return <Navigate to="/login" state={{ from: location }} replace />;
  }

  if (requiredRole && user.role !== requiredRole) {
    return <Navigate to="/unauthorized" replace />;
  }

  return children;
};

// Página de login
const LoginPage = () => {
  const { login } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  
  const from = location.state?.from?.pathname || '/dashboard';

  const handleSubmit = async (e) => {
    e.preventDefault();
    const formData = new FormData(e.target);
    const credentials = {
      username: formData.get('username'),
      password: formData.get('password')
    };

    try {
      await login(credentials);
      navigate(from, { replace: true });
    } catch (error) {
      console.error('Login failed:', error);
    }
  };

  return (
    <div>
      <h2>Iniciar Sesión</h2>
      <form onSubmit={handleSubmit}>
        <input name="username" type="text" placeholder="Usuario" required />
        <input name="password" type="password" placeholder="Contraseña" required />
        <button type="submit">Entrar</button>
      </form>
    </div>
  );
};

// ==========================================
// 7. CARGA DIFERIDA (LAZY LOADING)
// ==========================================

// Componentes cargados de forma diferida
const LazyHome = lazy(() => import('./pages/Home'));
const LazyAbout = lazy(() => import('./pages/About'));
const LazyContact = lazy(() => import('./pages/Contact'));

const LazyLoadingExample = () => {
  return (
    <Router>
      <nav>
        <Link to="/">Inicio</Link>
        <Link to="/about">Acerca de</Link>
        <Link to="/contact">Contacto</Link>
      </nav>

      <Suspense fallback={<div>Cargando página...</div>}>
        <Routes>
          <Route path="/" element={<LazyHome />} />
          <Route path="/about" element={<LazyAbout />} />
          <Route path="/contact" element={<LazyContact />} />
        </Routes>
      </Suspense>
    </Router>
  );
};

// ==========================================
// 8. MANEJO DE ERRORES EN RUTAS
// ==========================================

const ErrorBoundary = ({ children }) => {
  const [hasError, setHasError] = useState(false);

  useEffect(() => {
    const handleError = () => setHasError(true);
    window.addEventListener('error', handleError);
    return () => window.removeEventListener('error', handleError);
  }, []);

  if (hasError) {
    return (
      <div>
        <h2>Algo salió mal</h2>
        <p>Ha ocurrido un error inesperado.</p>
        <button onClick={() => setHasError(false)}>
          Intentar de nuevo
        </button>
      </div>
    );
  }

  return children;
};

// ==========================================
// 9. REDIRECCIONES CONDICIONALES
// ==========================================

const ConditionalRedirectExample = () => {
  const { user } = useAuth();

  return (
    <Routes>
      {/* Redirigir al dashboard si está autenticado */}
      <Route 
        path="/" 
        element={user ? <Navigate to="/dashboard" replace /> : <HomePage />} 
      />
      
      {/* Redirigir al login si no está autenticado */}
      <Route 
        path="/dashboard" 
        element={
          <ProtectedRoute>
            <Dashboard />
          </ProtectedRoute>
        } 
      />
      
      {/* Redirigir si ya está autenticado */}
      <Route 
        path="/login" 
        element={user ? <Navigate to="/dashboard" replace /> : <LoginPage />} 
      />
    </Routes>
  );
};

// ==========================================
// 10. COMPARTIR ESTADO ENTRE RUTAS
// ==========================================

const SharedStateExample = () => {
  const [sharedData, setSharedData] = useState({
    cart: [],
    user: null,
    preferences: {}
  });

  return (
    <Router>
      <Routes>
        <Route 
          path="/" 
          element={<Layout sharedData={sharedData} setSharedData={setSharedData} />}
        >
          <Route index element={<Home />} />
          <Route path="products" element={<Products />} />
          <Route path="cart" element={<Cart />} />
        </Route>
      </Routes>
    </Router>
  );
};

// Layout que comparte estado con las rutas hijas
const LayoutWithSharedState = ({ sharedData, setSharedData }) => {
  return (
    <div>
      <nav>
        <Link to="/">Inicio</Link>
        <Link to="/products">Productos</Link>
        <Link to="/cart">
          Carrito ({sharedData.cart.length})
        </Link>
      </nav>
      
      {/* Pasar datos a las rutas hijas */}
      <Outlet context={{ sharedData, setSharedData }} />
    </div>
  );
};

// Componente hijo que usa el contexto del outlet
const ProductsWithSharedState = () => {
  const { sharedData, setSharedData } = useOutletContext();
  
  const addToCart = (product) => {
    setSharedData(prev => ({
      ...prev,
      cart: [...prev.cart, product]
    }));
  };

  return (
    <div>
      <h2>Productos</h2>
      <button onClick={() => addToCart({ id: 1, name: 'Producto 1' })}>
        Agregar Producto 1 al carrito
      </button>
      <p>Items en carrito: {sharedData.cart.length}</p>
    </div>
  );
};

// ==========================================
// COMPONENTES AUXILIARES
// ==========================================

const Home = () => <div><h1>Página de Inicio</h1></div>;
const About = () => <div><h1>Acerca de Nosotros</h1></div>;
const Contact = () => <div><h1>Contacto</h1></div>;
const Dashboard = () => <div><h1>Dashboard</h1></div>;
const Users = () => <div><h1>Lista de Usuarios</h1></div>;
const Settings = () => <div><h1>Configuraciones</h1></div>;
const NotFound = () => <div><h1>404 - Página no encontrada</h1></div>;
const HomePage = () => <div><h1>Bienvenido</h1></div>;
const Products = () => <div><h1>Productos</h1></div>;
const Cart = () => <div><h1>Carrito de Compras</h1></div>;

// ==========================================
// EXPORTACIONES PARA USO EDUCATIVO
// ==========================================

export {
  BasicRoutingExample,
  NestedRoutingExample,
  UserDetail,
  ProgrammaticNavigationExample,
  SearchWithFilters,
  AuthProvider,
  useAuth,
  ProtectedRoute,
  LoginPage,
  LazyLoadingExample,
  ErrorBoundary,
  ConditionalRedirectExample,
  SharedStateExample,
  LayoutWithSharedState,
  ProductsWithSharedState
};

// ==========================================
// NOTAS EDUCATIVAS
// ==========================================

/*
CONCEPTOS CLAVE DEMOSTRADOS:

1. **Configuración Básica**: Router, Routes, Route
2. **Navegación**: Link, NavLink, programática con useNavigate
3. **Rutas Anidadas**: Layout con Outlet para contenido dinámico
4. **Parámetros**: useParams para parámetros de ruta dinámicos
5. **Query Strings**: useSearchParams para filtros y búsquedas
6. **Autenticación**: Rutas protegidas y redirecciones
7. **Optimización**: Lazy loading con React.lazy y Suspense
8. **Estado**: Compartir datos entre rutas usando contexto
9. **Errores**: Manejo de errores y páginas 404
10. **UX**: Loading states y feedback visual

PATRONES RECOMENDADOS:

- Usar NavLink para navegación con estados activos
- Implementar lazy loading para mejorar performance
- Proteger rutas sensibles con autenticación
- Manejar estados de carga y error apropiadamente
- Usar parámetros de query para filtros persistentes
- Implementar breadcrumbs para mejor UX
- Usar el estado de location para pasar datos entre rutas

MEJORES PRÁCTICAS:

- Mantener la URL como fuente de verdad
- Implementar manejo de errores robusto
- Usar TypeScript para mejor desarrollo
- Implementar tests para las rutas críticas
- Considerar SEO y accesibilidad
- Optimizar bundle size con code splitting
*/
