import React from 'react';
import { Container, Row, Col, Card } from 'react-bootstrap';

const Location = () => {
  const locationInfo = {
    address: "Calle 38 #13-47, Bogotá",
    phone: "+57 1 234 5678",
    email: "info@burgerhouse.com",
    hours: {
      "Lunes - Jueves": "11:00 AM - 10:00 PM",
      "Viernes - Sábado": "11:00 AM - 11:00 PM",
      "Domingo": "12:00 PM - 9:00 PM"
    }
  };

  const features = [
    {
      icon: "fas fa-parking",
      title: "Parqueadero Gratuito",
      description: "Contamos con espacios de parqueo para nuestros clientes"
    },
    {
      icon: "fas fa-wifi",
      title: "WiFi Gratuito",
      description: "Internet de alta velocidad disponible en todo el restaurante"
    },
    {
      icon: "fas fa-wheelchair",
      title: "Acceso Universal",
      description: "Instalaciones completamente accesibles para personas con movilidad reducida"
    },
    {
      icon: "fas fa-baby",
      title: "Familiar",
      description: "Ambiente perfecto para familias con niños, incluyendo sillas altas"
    },
    {
      icon: "fas fa-credit-card",
      title: "Múltiples Pagos",
      description: "Aceptamos efectivo, tarjetas de crédito/débito y pagos digitales"
    },
    {
      icon: "fas fa-motorcycle",
      title: "Servicio a Domicilio",
      description: "Delivery disponible en toda la ciudad con tiempo estimado de 30-45 min"
    }
  ];

  return (
    <div className="location-page">
      {/* Header Section */}
      <section className="location-header bg-primary-gradient text-white py-5 mt-5">
        <Container>
          <Row className="text-center">
            <Col>
              <h1 className="display-3 fw-bold mb-3 fade-in">
                Nuestra Ubicación
              </h1>
              <p className="lead fade-in" style={{animationDelay: '0.3s'}}>
                Encuéntranos en el corazón de Bogotá y vive la experiencia BurgerHouse
              </p>
            </Col>
          </Row>
        </Container>
      </section>

      {/* Map and Info Section */}
      <section className="map-section py-5">
        <Container>
          <Row>
            {/* Map */}
            <Col lg={8} className="mb-4">
              <Card className="map-card shadow-custom border-0">
                <Card.Header className="bg-primary-gradient text-white">
                  <h4 className="mb-0">
                    <i className="fas fa-map-marker-alt me-2"></i>
                    Ubicación en el Mapa
                  </h4>
                </Card.Header>
                <Card.Body className="p-0">
                  <div className="map-container">
                    <iframe 
                      src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d63629.391993251666!2d-74.08611062116427!3d4.623153712437214!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x8e3f9b13a39912ff%3A0x923f6fc8407fcede!2sEl%20Corral%20Calle%2038!5e0!3m2!1ses!2sco!4v1757446380258!5m2!1ses!2sco" 
                      width="100%" 
                      height="450" 
                      style={{border: 0, borderRadius: '0 0 15px 15px'}} 
                      allowFullScreen="" 
                      loading="lazy" 
                      referrerPolicy="no-referrer-when-downgrade"
                      title="Ubicación BurgerHouse"
                    ></iframe>
                  </div>
                </Card.Body>
              </Card>
            </Col>

            {/* Location Info */}
            <Col lg={4} className="mb-4">
              <Card className="info-card shadow-custom border-0 h-100">
                <Card.Header className="bg-primary-gradient text-white">
                  <h4 className="mb-0">
                    <i className="fas fa-info-circle me-2"></i>
                    Información de Contacto
                  </h4>
                </Card.Header>
                <Card.Body className="p-4">
                  <div className="contact-item mb-4">
                    <div className="d-flex align-items-start">
                      <div className="contact-icon me-3">
                        <i className="fas fa-map-marker-alt fa-lg text-primary-custom"></i>
                      </div>
                      <div>
                        <h6 className="fw-bold mb-1">Dirección</h6>
                        <p className="text-muted mb-0">{locationInfo.address}</p>
                      </div>
                    </div>
                  </div>

                  <div className="contact-item mb-4">
                    <div className="d-flex align-items-start">
                      <div className="contact-icon me-3">
                        <i className="fas fa-phone fa-lg text-primary-custom"></i>
                      </div>
                      <div>
                        <h6 className="fw-bold mb-1">Teléfono</h6>
                        <p className="text-muted mb-0">
                          <a href={`tel:${locationInfo.phone}`} className="text-decoration-none text-muted">
                            {locationInfo.phone}
                          </a>
                        </p>
                      </div>
                    </div>
                  </div>

                  <div className="contact-item mb-4">
                    <div className="d-flex align-items-start">
                      <div className="contact-icon me-3">
                        <i className="fas fa-envelope fa-lg text-primary-custom"></i>
                      </div>
                      <div>
                        <h6 className="fw-bold mb-1">Email</h6>
                        <p className="text-muted mb-0">
                          <a href={`mailto:${locationInfo.email}`} className="text-decoration-none text-muted">
                            {locationInfo.email}
                          </a>
                        </p>
                      </div>
                    </div>
                  </div>

                  <div className="hours-section">
                    <h6 className="fw-bold mb-3 text-primary-custom">
                      <i className="fas fa-clock me-2"></i>
                      Horarios de Atención
                    </h6>
                    {Object.entries(locationInfo.hours).map(([day, hours], index) => (
                      <div key={index} className="d-flex justify-content-between mb-2">
                        <span className="fw-medium">{day}:</span>
                        <span className="text-muted">{hours}</span>
                      </div>
                    ))}
                  </div>
                </Card.Body>
              </Card>
            </Col>
          </Row>
        </Container>
      </section>

      {/* Features Section */}
      <section className="features-section bg-light py-5">
        <Container>
          <Row className="text-center mb-5">
            <Col>
              <h2 className="display-5 fw-bold text-primary-custom mb-3 slide-up">
                Comodidades y Servicios
              </h2>
              <p className="lead text-muted slide-up">
                Todo lo que necesitas para una experiencia perfecta
              </p>
            </Col>
          </Row>
          
          <Row>
            {features.map((feature, index) => (
              <Col lg={4} md={6} className="mb-4" key={index}>
                <Card className={`feature-card h-100 text-center p-4 border-0 shadow-custom bounce-in`} 
                      style={{animationDelay: `${index * 0.1}s`}}>
                  <div className="feature-icon mb-3">
                    <i className={`${feature.icon} fa-3x text-primary-custom`}></i>
                  </div>
                  <Card.Title className="h5 text-dark mb-3">
                    {feature.title}
                  </Card.Title>
                  <Card.Text className="text-muted">
                    {feature.description}
                  </Card.Text>
                </Card>
              </Col>
            ))}
          </Row>
        </Container>
      </section>

      {/* How to Get Here Section */}
      <section className="directions-section py-5">
        <Container>
          <Row className="text-center mb-5">
            <Col>
              <h2 className="display-5 fw-bold text-primary-custom mb-3 slide-up">
                Cómo Llegar
              </h2>
              <p className="lead text-muted slide-up">
                Te explicamos las mejores rutas para visitarnos
              </p>
            </Col>
          </Row>
          
          <Row>
            <Col lg={4} className="mb-4">
              <Card className="direction-card text-center p-4 border-0 shadow-custom slide-up">
                <div className="direction-icon mb-3">
                  <i className="fas fa-car fa-3x text-secondary-custom"></i>
                </div>
                <Card.Title className="h5 text-dark mb-3">En Automóvil</Card.Title>
                <Card.Text className="text-muted">
                  Desde el centro de Bogotá, toma la Carrera 13 hacia el norte. 
                  Gira a la derecha en la Calle 38. Parqueadero disponible.
                </Card.Text>
              </Card>
            </Col>
            
            <Col lg={4} className="mb-4">
              <Card className="direction-card text-center p-4 border-0 shadow-custom slide-up" 
                    style={{animationDelay: '0.2s'}}>
                <div className="direction-icon mb-3">
                  <i className="fas fa-bus fa-3x text-secondary-custom"></i>
                </div>
                <Card.Title className="h5 text-dark mb-3">Transporte Público</Card.Title>
                <Card.Text className="text-muted">
                  Estación de TransMilenio más cercana: "Calle 39". 
                  También puedes tomar las rutas de bus urbano 13-1, 21-3 o 9-6.
                </Card.Text>
              </Card>
            </Col>
            
            <Col lg={4} className="mb-4">
              <Card className="direction-card text-center p-4 border-0 shadow-custom slide-up" 
                    style={{animationDelay: '0.4s'}}>
                <div className="direction-icon mb-3">
                  <i className="fas fa-bicycle fa-3x text-secondary-custom"></i>
                </div>
                <Card.Title className="h5 text-dark mb-3">En Bicicleta</Card.Title>
                <Card.Text className="text-muted">
                  Contamos con parqueadero para bicicletas. Usa la cicloruta de la 
                  Carrera 13 y gira en la Calle 38.
                </Card.Text>
              </Card>
            </Col>
          </Row>
        </Container>
      </section>

      <style jsx>{`
        .location-header {
          margin-top: 76px;
        }
        
        .map-card,
        .info-card {
          border-radius: 15px;
          overflow: hidden;
        }
        
        .map-container {
          position: relative;
          overflow: hidden;
        }
        
        .contact-icon {
          width: 30px;
          display: flex;
          justify-content: center;
        }
        
        .contact-item {
          padding: 15px;
          border-radius: 10px;
          transition: var(--transition-fast);
        }
        
        .contact-item:hover {
          background: var(--light-color);
          transform: translateX(5px);
        }
        
        .hours-section {
          background: var(--light-color);
          padding: 20px;
          border-radius: 10px;
          margin-top: 20px;
        }
        
        .feature-card,
        .direction-card {
          transition: var(--transition-fast);
          border-radius: 15px;
        }
        
        .feature-card:hover,
        .direction-card:hover {
          transform: translateY(-10px);
          box-shadow: var(--shadow-heavy) !important;
        }
        
        .feature-icon,
        .direction-icon {
          transition: var(--transition-fast);
        }
        
        .feature-card:hover .feature-icon,
        .direction-card:hover .direction-icon {
          transform: scale(1.1);
        }
        
        @media (max-width: 768px) {
          .map-container iframe {
            height: 300px;
          }
          
          .display-3 {
            font-size: 2.5rem;
          }
          
          .display-5 {
            font-size: 2rem;
          }
        }
        
        @media (max-width: 576px) {
          .contact-item {
            padding: 10px;
          }
          
          .hours-section {
            padding: 15px;
          }
        }
      `}</style>
    </div>
  );
};

export default Location;
