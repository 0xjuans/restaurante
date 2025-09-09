import React, { useState } from 'react';
import { Container, Row, Col, Card, Button, Nav, Tab } from 'react-bootstrap';
import menuData from '../data/menuData.jsx';

const Menu = () => {
  const [activeCategory, setActiveCategory] = useState('hamburguesas');

  const categories = [
    { key: 'hamburguesas', name: 'Hamburguesas', icon: 'fas fa-hamburger' },
    { key: 'acompañamientos', name: 'Acompañamientos', icon: 'fas fa-seedling' },
    { key: 'bebidas', name: 'Bebidas', icon: 'fas fa-glass-cheers' },
    { key: 'postres', name: 'Postres', icon: 'fas fa-ice-cream' }
  ];

  return (
    <div className="menu-page">
      {/* Header Section */}
      <section className="menu-header bg-primary-gradient text-white py-5 mt-5">
        <Container>
          <Row className="text-center">
            <Col>
              <h1 className="display-3 fw-bold mb-3 fade-in">
                Nuestro Menú
              </h1>
              <p className="lead fade-in" style={{animationDelay: '0.3s'}}>
                Descubre nuestra selección de hamburguesas artesanales y acompañamientos deliciosos
              </p>
            </Col>
          </Row>
        </Container>
      </section>

      {/* Menu Content */}
      <section className="menu-content py-5">
        <Container>
          {/* Category Navigation */}
          <Row className="mb-5">
            <Col>
              <Nav variant="pills" className="justify-content-center category-nav">
                {categories.map((category) => (
                  <Nav.Item key={category.key} className="mx-2 mb-3">
                    <Nav.Link
                      active={activeCategory === category.key}
                      onClick={() => setActiveCategory(category.key)}
                      className="category-pill"
                    >
                      <i className={`${category.icon} me-2`}></i>
                      {category.name}
                    </Nav.Link>
                  </Nav.Item>
                ))}
              </Nav>
            </Col>
          </Row>

          {/* Menu Items */}
          <Tab.Content>
            <Tab.Pane active={true}>
              <Row>
                {menuData[activeCategory]?.map((item, index) => (
                  <Col lg={4} md={6} className="mb-4" key={item.id}>
                    <Card className={`menu-card card-custom hover-lift slide-up`} style={{animationDelay: `${index * 0.1}s`}}>
                      <div className="card-img-container position-relative overflow-hidden">
                        <Card.Img 
                          variant="top" 
                          src={item.image} 
                          alt={item.name}
                          className="menu-item-image"
                        />
                        {item.popular && (
                          <div className="popular-badge position-absolute top-0 start-0 m-3">
                            <span className="badge bg-success">
                              <i className="fas fa-star me-1"></i>
                              Popular
                            </span>
                          </div>
                        )}
                        {item.new && (
                          <div className="new-badge position-absolute top-0 start-0 m-3">
                            <span className="badge bg-accent">
                              <i className="fas fa-sparkles me-1"></i>
                              Nuevo
                            </span>
                          </div>
                        )}
                        <div className="price-overlay position-absolute bottom-0 end-0 m-3">
                          <span className="price-tag fw-bold text-white">
                            {item.price}
                          </span>
                        </div>
                      </div>
                      
                      <Card.Body className="p-4">
                        <div className="d-flex justify-content-between align-items-start mb-3">
                          <Card.Title className="h5 text-primary-custom mb-0">
                            {item.name}
                          </Card.Title>
                          {item.spicy && (
                            <span className="spicy-indicator text-danger" title="Picante">
                              <i className="fas fa-pepper-hot"></i>
                            </span>
                          )}
                        </div>
                        
                        <Card.Text className="text-muted mb-3">
                          {item.description}
                        </Card.Text>
                        
                        {item.ingredients && (
                          <div className="ingredients mb-3">
                            <small className="text-muted">
                              <strong>Ingredientes:</strong> {item.ingredients.join(', ')}
                            </small>
                          </div>
                        )}
                        
                        <div className="d-flex justify-content-between align-items-center">
                          <div className="rating">
                            {[...Array(5)].map((_, i) => (
                              <i 
                                key={i} 
                                className={`fas fa-star ${i < (item.rating || 5) ? 'text-accent' : 'text-muted'}`}
                              ></i>
                            ))}
                            <small className="text-muted ms-2">({item.rating || 5}/5)</small>
                          </div>
                          <Button className="btn-primary-custom btn-sm">
                            <i className="fas fa-plus me-1"></i>
                            Agregar
                          </Button>
                        </div>
                      </Card.Body>
                    </Card>
                  </Col>
                ))}
              </Row>
            </Tab.Pane>
          </Tab.Content>

          {/* Info Section */}
          <Row className="mt-5">
            <Col>
              <div className="info-section bg-light rounded p-4 text-center">
                <h4 className="text-primary-custom mb-3">
                  <i className="fas fa-info-circle me-2"></i>
                  Información Importante
                </h4>
                <Row>
                  <Col md={4} className="mb-3">
                    <i className="fas fa-clock text-secondary-custom mb-2 d-block"></i>
                    <strong>Tiempo de preparación:</strong><br />
                    <small className="text-muted">15-20 minutos en promedio</small>
                  </Col>
                  <Col md={4} className="mb-3">
                    <i className="fas fa-utensils text-secondary-custom mb-2 d-block"></i>
                    <strong>Personalización:</strong><br />
                    <small className="text-muted">Adaptamos tu pedido a tus gustos</small>
                  </Col>
                  <Col md={4} className="mb-3">
                    <i className="fas fa-motorcycle text-secondary-custom mb-2 d-block"></i>
                    <strong>Domicilio:</strong><br />
                    <small className="text-muted">Disponible en toda la ciudad</small>
                  </Col>
                </Row>
              </div>
            </Col>
          </Row>
        </Container>
      </section>

      <style jsx>{`
        .menu-header {
          margin-top: 76px;
        }
        
        .category-nav .nav-link {
          border-radius: 25px;
          padding: 12px 24px;
          font-weight: 600;
          transition: var(--transition-fast);
          border: 2px solid transparent;
          color: var(--dark-color);
        }
        
        .category-nav .nav-link:hover {
          background: var(--light-color);
          transform: translateY(-2px);
        }
        
        .category-nav .nav-link.active {
          background: var(--gradient-primary);
          color: white;
          border-color: var(--primary-color);
          box-shadow: var(--shadow-medium);
        }
        
        .menu-card {
          transition: var(--transition-fast);
          border: none;
          border-radius: 20px;
          overflow: hidden;
        }
        
        .menu-item-image {
          height: 200px;
          object-fit: cover;
          transition: var(--transition-fast);
        }
        
        .menu-card:hover .menu-item-image {
          transform: scale(1.05);
        }
        
        .price-tag {
          background: var(--gradient-primary);
          padding: 8px 16px;
          border-radius: 20px;
          font-size: 1.1rem;
          box-shadow: var(--shadow-light);
        }
        
        .popular-badge .badge,
        .new-badge .badge {
          padding: 8px 12px;
          border-radius: 15px;
          font-size: 0.8rem;
        }
        
        .spicy-indicator {
          font-size: 1.2rem;
          animation: pulse 2s infinite;
        }
        
        .rating .fa-star {
          font-size: 0.9rem;
        }
        
        .ingredients {
          font-size: 0.85rem;
          line-height: 1.4;
        }
        
        .info-section {
          border: 1px solid var(--light-color);
        }
        
        .info-section i {
          font-size: 1.5rem;
        }
        
        @keyframes pulse {
          0% { transform: scale(1); }
          50% { transform: scale(1.1); }
          100% { transform: scale(1); }
        }
        
        @media (max-width: 768px) {
          .category-nav {
            flex-direction: column;
            align-items: center;
          }
          
          .category-nav .nav-item {
            width: 100%;
            max-width: 250px;
          }
          
          .category-nav .nav-link {
            text-align: center;
            width: 100%;
          }
        }
      `}</style>
    </div>
  );
};

export default Menu;
