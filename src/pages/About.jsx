import React from 'react';
import { Container, Row, Col, Card } from 'react-bootstrap';
import teamImage from '../assets/img/vista-frontal-mujer-comiendo-hamburguesas-de-carne.jpg';
import burgerImage from '../assets/img/naturaleza-muerta-deliciosa-hamburguesa-americana_23-2149637291.jpg';

const About = () => {
  const teamMembers = [
    {
      id: 1,
      name: "Carlos Rodríguez",
      position: "Chef Ejecutivo",
      description: "Con más de 15 años de experiencia en gastronomía internacional, Carlos lidera nuestra cocina con pasión y creatividad.",
      image: teamImage
    },
    {
      id: 2,
      name: "María González",
      position: "Gerente General",
      description: "María asegura que cada cliente viva una experiencia excepcional desde el momento que entra a nuestro restaurante.",
      image: teamImage
    },
    {
      id: 3,
      name: "Juan Pérez",
      position: "Sommelier",
      description: "Experto en maridajes, Juan selecciona las mejores bebidas para acompañar nuestras deliciosas hamburguesas.",
      image: teamImage
    }
  ];

  const values = [
    {
      icon: "fas fa-leaf",
      title: "Ingredientes Frescos",
      description: "Trabajamos únicamente con proveedores locales para garantizar la frescura y calidad de todos nuestros ingredientes."
    },
    {
      icon: "fas fa-heart",
      title: "Pasión por la Cocina",
      description: "Cada hamburguesa es preparada con amor y dedicación, utilizando recetas tradicionales y técnicas modernas."
    },
    {
      icon: "fas fa-users",
      title: "Experiencia del Cliente",
      description: "Nos enfocamos en crear momentos memorables para cada uno de nuestros visitantes, desde el servicio hasta el ambiente."
    },
    {
      icon: "fas fa-globe-americas",
      title: "Responsabilidad Social",
      description: "Estamos comprometidos con prácticas sostenibles y apoyamos a la comunidad local en cada oportunidad."
    }
  ];

  return (
    <div className="about-page">
      {/* Header Section */}
      <section className="about-header bg-primary-gradient text-white py-5 mt-5">
        <Container>
          <Row className="text-center">
            <Col>
              <h1 className="display-3 fw-bold mb-3 fade-in">
                Nuestra Historia
              </h1>
              <p className="lead fade-in" style={{animationDelay: '0.3s'}}>
                Conoce la pasión y dedicación detrás de BurgerHouse
              </p>
            </Col>
          </Row>
        </Container>
      </section>

      {/* Story Section */}
      <section className="story-section py-5">
        <Container>
          <Row className="align-items-center">
            <Col lg={6} className="mb-4">
              <div className="story-content slide-up">
                <h2 className="display-5 fw-bold text-primary-custom mb-4">
                  Desde 2015, Creando Momentos Deliciosos
                </h2>
                <p className="lead mb-4">
                  BurgerHouse nació del sueño de crear las mejores hamburguesas artesanales 
                  de Bogotá. Todo comenzó en una pequeña cocina con una gran pasión por la 
                  gastronomía y el deseo de ofrecer algo único a nuestra comunidad.
                </p>
                <p className="mb-4">
                  Hoy, después de más de 8 años, seguimos comprometidos con la excelencia, 
                  utilizando únicamente los mejores ingredientes locales y preparando cada 
                  hamburguesa con el mismo amor y dedicación del primer día.
                </p>
                <p className="text-muted">
                  Nuestro secreto no está solo en las recetas, sino en el cariño que ponemos 
                  en cada detalle, desde la selección de la carne hasta el último toque de 
                  presentación en el plato.
                </p>
              </div>
            </Col>
            <Col lg={6} className="mb-4">
              <div className="story-image slide-up" style={{animationDelay: '0.3s'}}>
                <img 
                  src={burgerImage} 
                  alt="Nuestra historia" 
                  className="img-fluid rounded shadow-custom"
                />
              </div>
            </Col>
          </Row>
        </Container>
      </section>

      {/* Values Section */}
      <section className="values-section bg-light py-5">
        <Container>
          <Row className="text-center mb-5">
            <Col>
              <h2 className="display-5 fw-bold text-primary-custom mb-3 slide-up">
                Nuestros Valores
              </h2>
              <p className="lead text-muted slide-up">
                Los principios que guían cada decisión en BurgerHouse
              </p>
            </Col>
          </Row>
          
          <Row>
            {values.map((value, index) => (
              <Col lg={3} md={6} className="mb-4" key={index}>
                <Card className={`values-card h-100 text-center p-4 border-0 shadow-custom bounce-in`} 
                      style={{animationDelay: `${index * 0.2}s`}}>
                  <div className="value-icon mb-3">
                    <i className={`${value.icon} fa-3x text-primary-custom`}></i>
                  </div>
                  <Card.Title className="h5 text-dark mb-3">
                    {value.title}
                  </Card.Title>
                  <Card.Text className="text-muted">
                    {value.description}
                  </Card.Text>
                </Card>
              </Col>
            ))}
          </Row>
        </Container>
      </section>

      {/* Team Section */}
      <section className="team-section py-5">
        <Container>
          <Row className="text-center mb-5">
            <Col>
              <h2 className="display-5 fw-bold text-primary-custom mb-3 slide-up">
                Nuestro Equipo
              </h2>
              <p className="lead text-muted slide-up">
                Conoce a las personas apasionadas que hacen posible la magia de BurgerHouse
              </p>
            </Col>
          </Row>
          
          <Row>
            {teamMembers.map((member, index) => (
              <Col lg={4} md={6} className="mb-4" key={member.id}>
                <Card className={`team-card text-center border-0 shadow-custom slide-up`} 
                      style={{animationDelay: `${index * 0.2}s`}}>
                  <div className="team-image-container position-relative">
                    <Card.Img 
                      variant="top" 
                      src={member.image} 
                      alt={member.name}
                      className="team-image"
                    />
                    <div className="team-overlay position-absolute w-100 h-100 d-flex align-items-center justify-content-center">
                      <div className="social-links">
                        <a href="#" className="text-white mx-2">
                          <i className="fab fa-linkedin-in"></i>
                        </a>
                        <a href="#" className="text-white mx-2">
                          <i className="fab fa-twitter"></i>
                        </a>
                        <a href="#" className="text-white mx-2">
                          <i className="fab fa-instagram"></i>
                        </a>
                      </div>
                    </div>
                  </div>
                  <Card.Body className="p-4">
                    <Card.Title className="h4 text-primary-custom mb-2">
                      {member.name}
                    </Card.Title>
                    <p className="text-secondary-custom fw-bold mb-3">
                      {member.position}
                    </p>
                    <Card.Text className="text-muted">
                      {member.description}
                    </Card.Text>
                  </Card.Body>
                </Card>
              </Col>
            ))}
          </Row>
        </Container>
      </section>

      {/* Stats Section */}
      <section className="stats-section bg-primary-gradient text-white py-5">
        <Container>
          <Row className="text-center">
            <Col lg={3} md={6} className="mb-4">
              <div className="stat-item bounce-in">
                <div className="stat-number display-4 fw-bold mb-2">
                  <span data-target="50000">50,000+</span>
                </div>
                <p className="stat-label lead">
                  Hamburguesas Servidas
                </p>
              </div>
            </Col>
            <Col lg={3} md={6} className="mb-4">
              <div className="stat-item bounce-in" style={{animationDelay: '0.2s'}}>
                <div className="stat-number display-4 fw-bold mb-2">
                  <span data-target="8">8+</span>
                </div>
                <p className="stat-label lead">
                  Años de Experiencia
                </p>
              </div>
            </Col>
            <Col lg={3} md={6} className="mb-4">
              <div className="stat-item bounce-in" style={{animationDelay: '0.4s'}}>
                <div className="stat-number display-4 fw-bold mb-2">
                  <span data-target="15000">15,000+</span>
                </div>
                <p className="stat-label lead">
                  Clientes Satisfechos
                </p>
              </div>
            </Col>
            <Col lg={3} md={6} className="mb-4">
              <div className="stat-item bounce-in" style={{animationDelay: '0.6s'}}>
                <div className="stat-number display-4 fw-bold mb-2">
                  <span data-target="24">24</span>
                </div>
                <p className="stat-label lead">
                  Recetas Únicas
                </p>
              </div>
            </Col>
          </Row>
        </Container>
      </section>

      <style jsx>{`
        .about-header {
          margin-top: 76px;
        }
        
        .story-image img {
          transition: var(--transition-fast);
        }
        
        .story-image:hover img {
          transform: scale(1.05);
        }
        
        .values-card {
          transition: var(--transition-fast);
          border-radius: 15px;
        }
        
        .values-card:hover {
          transform: translateY(-10px);
          box-shadow: var(--shadow-heavy) !important;
        }
        
        .value-icon {
          transition: var(--transition-fast);
        }
        
        .values-card:hover .value-icon {
          transform: scale(1.1);
        }
        
        .team-card {
          border-radius: 20px;
          overflow: hidden;
          transition: var(--transition-fast);
        }
        
        .team-card:hover {
          transform: translateY(-5px);
        }
        
        .team-image-container {
          overflow: hidden;
        }
        
        .team-image {
          height: 300px;
          object-fit: cover;
          transition: var(--transition-fast);
        }
        
        .team-overlay {
          background: rgba(211, 47, 47, 0.8);
          opacity: 0;
          transition: var(--transition-fast);
          top: 0;
          left: 0;
        }
        
        .team-card:hover .team-overlay {
          opacity: 1;
        }
        
        .team-card:hover .team-image {
          transform: scale(1.1);
        }
        
        .social-links a {
          display: inline-block;
          width: 40px;
          height: 40px;
          line-height: 40px;
          text-align: center;
          border-radius: 50%;
          background: rgba(255, 255, 255, 0.2);
          transition: var(--transition-fast);
          text-decoration: none;
        }
        
        .social-links a:hover {
          background: white;
          color: var(--primary-color) !important;
          transform: scale(1.1);
        }
        
        .stat-item {
          transition: var(--transition-fast);
        }
        
        .stat-item:hover {
          transform: scale(1.05);
        }
        
        .stat-number {
          color: var(--accent-color);
        }
        
        @media (max-width: 768px) {
          .display-3 {
            font-size: 2.5rem;
          }
          
          .display-5 {
            font-size: 2rem;
          }
          
          .team-image {
            height: 250px;
          }
        }
      `}</style>
    </div>
  );
};

export default About;
