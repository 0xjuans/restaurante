import React from 'react';
import { Container, Row, Col, Card, Button } from 'react-bootstrap';
import { Link } from 'react-router-dom';
import heroVideo from '../assets/img/4935045_Food_Fast_Food_3840x2160.mp4';
import burger1 from '../assets/img/naturaleza-muerta-deliciosa-hamburguesa-americana_23-2149637291.jpg';
import burger2 from '../assets/img/hamburguesa-vista-frontal-soporte_141793-15542.jpg';
import burger3 from '../assets/img/primer-plano-sabrosa-hamburguesa-casera-papas-fritas-llamas-fuego_392865-54.jpg';

const Home = () => {
  const featuredBurgers = [
    {
      id: 1,
      name: "Burger Clásica",
      description: "Carne jugosa, queso cheddar, lechuga, tomate y nuestra salsa especial",
      price: "$15.000",
      image: burger1
    },
    {
      id: 2,
      name: "Burger Premium",
      description: "Carne Angus, queso gourmet, cebolla caramelizada y tocino crujiente",
      price: "$22.000",
      image: burger2
    },
    {
      id: 3,
      name: "Burger BBQ",
      description: "Carne a la parrilla, salsa BBQ, aros de cebolla y papas especiales",
      price: "$18.000",
      image: burger3
    }
  ];

  return (
    <div className="home-page">
      {/* Hero Section con Video */}
      <section className="hero-section position-relative">
        <div className="video-background">
          <video autoPlay muted loop className="w-100 h-100 object-fit-cover">
            <source src={heroVideo} type="video/mp4" />
          </video>
        </div>
        <div className="overlay-gradient position-absolute w-100 h-100 d-flex align-items-center">
          <Container>
            <Row className="justify-content-center text-center">
              <Col lg={8}>
                <div className="hero-content text-white fade-in">
                  <h1 className="display-2 fw-bold mb-4 text-white">
                    Bienvenido a <span className="text-accent">BurgerHouse</span>
                  </h1>
                  <p className="lead mb-5 fs-4">
                    Las hamburguesas más deliciosas de la ciudad, preparadas con 
                    ingredientes frescos y amor por la gastronomía
                  </p>
                  <div className="hero-buttons">
                    <Link to="/menu">
                      <Button className="btn-primary-custom me-3 mb-3">
                        <i className="fas fa-utensils me-2"></i>
                        Ver Menú
                      </Button>
                    </Link>
                    <Link to="/location">
                      <Button className="btn-outline-custom mb-3">
                        <i className="fas fa-map-marker-alt me-2"></i>
                        Nuestra Ubicación
                      </Button>
                    </Link>
                  </div>
                </div>
              </Col>
            </Row>
          </Container>
        </div>
      </section>

      {/* Sección de Hamburguesas Destacadas */}
      <section className="featured-section py-5">
        <Container>
          <Row className="text-center mb-5">
            <Col>
              <h2 className="display-4 fw-bold text-primary-custom mb-3 slide-up">
                Nuestras Especialidades
              </h2>
              <p className="lead text-muted slide-up">
                Descubre nuestras hamburguesas más populares, preparadas con los mejores ingredientes
              </p>
            </Col>
          </Row>
          
          <Row>
            {featuredBurgers.map((burger, index) => (
              <Col lg={4} md={6} className="mb-4" key={burger.id}>
                <Card className={`card-custom hover-lift slide-up`} style={{animationDelay: `${index * 0.2}s`}}>
                  <div className="card-img-container position-relative overflow-hidden">
                    <Card.Img 
                      variant="top" 
                      src={burger.image} 
                      alt={burger.name}
                      style={{height: '250px', objectFit: 'cover'}}
                    />
                    <div className="price-badge position-absolute top-0 end-0 m-3">
                      <span className="badge bg-primary-gradient fs-6 px-3 py-2">
                        {burger.price}
                      </span>
                    </div>
                  </div>
                  <Card.Body className="p-4">
                    <Card.Title className="h4 text-primary-custom mb-3">
                      {burger.name}
                    </Card.Title>
                    <Card.Text className="text-muted mb-4">
                      {burger.description}
                    </Card.Text>
                    <Button className="btn-primary-custom w-100">
                      <i className="fas fa-shopping-cart me-2"></i>
                      Ordenar Ahora
                    </Button>
                  </Card.Body>
                </Card>
              </Col>
            ))}
          </Row>
        </Container>
      </section>

      {/* Sección de Características */}
      <section className="features-section bg-light py-5">
        <Container>
          <Row className="text-center">
            <Col lg={3} md={6} className="mb-4">
              <div className="feature-item bounce-in">
                <div className="feature-icon mb-3">
                  <i className="fas fa-leaf fa-3x text-success"></i>
                </div>
                <h5 className="fw-bold">Ingredientes Frescos</h5>
                <p className="text-muted">
                  Seleccionamos los mejores ingredientes locales para garantizar frescura y calidad
                </p>
              </div>
            </Col>
            
            <Col lg={3} md={6} className="mb-4">
              <div className="feature-item bounce-in" style={{animationDelay: '0.2s'}}>
                <div className="feature-icon mb-3">
                  <i className="fas fa-fire fa-3x text-primary-custom"></i>
                </div>
                <h5 className="fw-bold">Preparación Artesanal</h5>
                <p className="text-muted">
                  Cada hamburguesa es preparada al momento con técnicas culinarias tradicionales
                </p>
              </div>
            </Col>
            
            <Col lg={3} md={6} className="mb-4">
              <div className="feature-item bounce-in" style={{animationDelay: '0.4s'}}>
                <div className="feature-icon mb-3">
                  <i className="fas fa-clock fa-3x text-secondary-custom"></i>
                </div>
                <h5 className="fw-bold">Servicio Rápido</h5>
                <p className="text-muted">
                  Entrega rápida sin comprometer la calidad de nuestros productos
                </p>
              </div>
            </Col>
            
            <Col lg={3} md={6} className="mb-4">
              <div className="feature-item bounce-in" style={{animationDelay: '0.6s'}}>
                <div className="feature-icon mb-3">
                  <i className="fas fa-heart fa-3x text-accent"></i>
                </div>
                <h5 className="fw-bold">Hecho con Amor</h5>
                <p className="text-muted">
                  Ponemos pasión en cada plato para crear una experiencia gastronómica única
                </p>
              </div>
            </Col>
          </Row>
        </Container>
      </section>

      {/* Call to Action */}
      <section className="cta-section bg-primary-gradient py-5 text-white">
        <Container>
          <Row className="text-center">
            <Col>
              <h2 className="display-5 fw-bold mb-3">
                ¿Listo para una experiencia única?
              </h2>
              <p className="lead mb-4">
                Visítanos hoy y descubre por qué somos el restaurante de hamburguesas favorito de la ciudad
              </p>
              <Link to="/contact">
                <Button className="btn-outline-custom" style={{borderColor: 'white', color: 'white'}}>
                  <i className="fas fa-phone me-2"></i>
                  Hacer Reservación
                </Button>
              </Link>
            </Col>
          </Row>
        </Container>
      </section>

      <style jsx>{`
        .hero-section {
          height: 100vh;
          overflow: hidden;
        }
        
        .video-background {
          position: absolute;
          top: 0;
          left: 0;
          width: 100%;
          height: 100%;
          z-index: -1;
        }
        
        .hero-content {
          z-index: 2;
        }
        
        .feature-item {
          padding: 2rem 1rem;
          transition: var(--transition-fast);
        }
        
        .feature-item:hover {
          transform: translateY(-10px);
        }
        
        .feature-icon {
          transition: var(--transition-fast);
        }
        
        .feature-item:hover .feature-icon {
          transform: scale(1.1);
        }
        
        .card-img-container::after {
          content: '';
          position: absolute;
          top: 0;
          left: 0;
          right: 0;
          bottom: 0;
          background: linear-gradient(45deg, transparent 0%, rgba(211, 47, 47, 0.1) 100%);
          opacity: 0;
          transition: var(--transition-fast);
        }
        
        .card-custom:hover .card-img-container::after {
          opacity: 1;
        }
        
        @media (max-width: 768px) {
          .hero-section {
            height: 70vh;
          }
          
          .display-2 {
            font-size: 2.5rem;
          }
          
          .hero-buttons .btn {
            width: 100%;
            margin: 0.5rem 0;
          }
        }
      `}</style>
    </div>
  );
};

export default Home;
