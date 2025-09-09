import React from 'react';
import { Container, Row, Col, Button } from 'react-bootstrap';
import { Link, useNavigate } from 'react-router-dom';

const NotFound = () => {
  const navigate = useNavigate();

  const goBack = () => {
    navigate(-1);
  };

  return (
    <div className="not-found-page">
      {/* Hero Section */}
      <section className="not-found-hero bg-primary-gradient text-white py-5 mt-5">
        <Container>
          <Row className="text-center">
            <Col>
              <div className="error-icon mb-4 fade-in">
                <i className="fas fa-hamburger fa-5x text-accent"></i>
              </div>
              <h1 className="display-1 fw-bold mb-3 fade-in" style={{animationDelay: '0.2s'}}>
                404
              </h1>
              <h2 className="display-5 mb-3 fade-in" style={{animationDelay: '0.4s'}}>
                ¡Oops! Página no encontrada
              </h2>
              <p className="lead mb-4 fade-in" style={{animationDelay: '0.6s'}}>
                Parece que esta página se perdió en la cocina. 
                No te preocupes, ¡tenemos otras deliciosas opciones para ti!
              </p>
            </Col>
          </Row>
        </Container>
      </section>

      {/* Content Section */}
      <section className="not-found-content py-5">
        <Container>
          <Row className="justify-content-center">
            <Col lg={8} className="text-center">
              <div className="error-illustration mb-5 slide-up">
                <div className="burger-stack">
                  <div className="burger-layer top-bun">🍞</div>
                  <div className="burger-layer lettuce">🥬</div>
                  <div className="burger-layer tomato">🍅</div>
                  <div className="burger-layer meat">🥩</div>
                  <div className="burger-layer cheese">🧀</div>
                  <div className="burger-layer bottom-bun">🍞</div>
                </div>
                <p className="mt-3 text-muted fs-5">
                  ¡Esta hamburguesa se desarmó como la página que buscas!
                </p>
              </div>

              <div className="error-message mb-5 slide-up" style={{animationDelay: '0.3s'}}>
                <h3 className="text-primary-custom mb-3">
                  ¿Qué puedes hacer?
                </h3>
                <Row>
                  <Col md={4} className="mb-3">
                    <div className="suggestion-card p-3">
                      <i className="fas fa-home fa-2x text-secondary-custom mb-3"></i>
                      <h5>Volver al Inicio</h5>
                      <p className="text-muted small">
                        Regresa a nuestra página principal y explora nuestro delicioso menú
                      </p>
                    </div>
                  </Col>
                  <Col md={4} className="mb-3">
                    <div className="suggestion-card p-3">
                      <i className="fas fa-utensils fa-2x text-secondary-custom mb-3"></i>
                      <h5>Ver el Menú</h5>
                      <p className="text-muted small">
                        Descubre nuestras especialidades y encuentra tu hamburguesa favorita
                      </p>
                    </div>
                  </Col>
                  <Col md={4} className="mb-3">
                    <div className="suggestion-card p-3">
                      <i className="fas fa-phone fa-2x text-secondary-custom mb-3"></i>
                      <h5>Contáctanos</h5>
                      <p className="text-muted small">
                        Si necesitas ayuda, nuestro equipo está listo para atenderte
                      </p>
                    </div>
                  </Col>
                </Row>
              </div>

              <div className="error-actions slide-up" style={{animationDelay: '0.6s'}}>
                <Link to="/">
                  <Button className="btn-primary-custom btn-lg me-3 mb-3">
                    <i className="fas fa-home me-2"></i>
                    Ir al Inicio
                  </Button>
                </Link>
                
                <Link to="/menu">
                  <Button className="btn-outline-custom btn-lg me-3 mb-3">
                    <i className="fas fa-utensils me-2"></i>
                    Ver Menú
                  </Button>
                </Link>
                
                <Button 
                  onClick={goBack} 
                  variant="outline-secondary" 
                  className="btn-lg mb-3"
                >
                  <i className="fas fa-arrow-left me-2"></i>
                  Regresar
                </Button>
              </div>
            </Col>
          </Row>
        </Container>
      </section>

      {/* Fun Facts Section */}
      <section className="fun-facts bg-light py-5">
        <Container>
          <Row className="text-center">
            <Col>
              <h3 className="text-primary-custom mb-4 slide-up">
                Mientras estás aquí, ¿sabías que...?
              </h3>
            </Col>
          </Row>
          <Row>
            <Col lg={4} className="mb-4">
              <div className="fact-card bounce-in">
                <div className="fact-icon mb-3">
                  <i className="fas fa-fire fa-3x text-primary-custom"></i>
                </div>
                <h5>¡Somos los más rápidos!</h5>
                <p className="text-muted">
                  Preparamos tu hamburguesa en menos de 15 minutos, 
                  más rápido de lo que tardaste en encontrar esta página
                </p>
              </div>
            </Col>
            <Col lg={4} className="mb-4">
              <div className="fact-card bounce-in" style={{animationDelay: '0.2s'}}>
                <div className="fact-icon mb-3">
                  <i className="fas fa-leaf fa-3x text-success"></i>
                </div>
                <h5>Ingredientes 100% Frescos</h5>
                <p className="text-muted">
                  Todos nuestros ingredientes son seleccionados diariamente, 
                  ¡más frescos que esta página de error!
                </p>
              </div>
            </Col>
            <Col lg={4} className="mb-4">
              <div className="fact-card bounce-in" style={{animationDelay: '0.4s'}}>
                <div className="fact-icon mb-3">
                  <i className="fas fa-heart fa-3x text-accent"></i>
                </div>
                <h5>Hecho con Amor</h5>
                <p className="text-muted">
                  Cada hamburguesa está preparada con el mismo cariño 
                  que pusimos en diseñar esta página 404
                </p>
              </div>
            </Col>
          </Row>
        </Container>
      </section>

      <style jsx>{`
        .not-found-hero {
          margin-top: 76px;
          min-height: 50vh;
          display: flex;
          align-items: center;
        }
        
        .error-icon {
          animation: bounce 2s infinite;
        }
        
        @keyframes bounce {
          0%, 20%, 50%, 80%, 100% {
            transform: translateY(0);
          }
          40% {
            transform: translateY(-30px);
          }
          60% {
            transform: translateY(-15px);
          }
        }
        
        .burger-stack {
          display: inline-block;
          position: relative;
          animation: wiggle 3s ease-in-out infinite;
        }
        
        .burger-layer {
          font-size: 2rem;
          display: block;
          animation: stackBounce 2s ease-in-out infinite;
        }
        
        .burger-layer:nth-child(1) { animation-delay: 0s; }
        .burger-layer:nth-child(2) { animation-delay: 0.1s; }
        .burger-layer:nth-child(3) { animation-delay: 0.2s; }
        .burger-layer:nth-child(4) { animation-delay: 0.3s; }
        .burger-layer:nth-child(5) { animation-delay: 0.4s; }
        .burger-layer:nth-child(6) { animation-delay: 0.5s; }
        
        @keyframes wiggle {
          0%, 100% { transform: rotate(0deg); }
          25% { transform: rotate(-3deg); }
          75% { transform: rotate(3deg); }
        }
        
        @keyframes stackBounce {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-10px); }
        }
        
        .suggestion-card {
          background: white;
          border-radius: 15px;
          box-shadow: var(--shadow-light);
          transition: var(--transition-fast);
          height: 100%;
        }
        
        .suggestion-card:hover {
          transform: translateY(-5px);
          box-shadow: var(--shadow-medium);
        }
        
        .fact-card {
          padding: 2rem;
          transition: var(--transition-fast);
        }
        
        .fact-card:hover {
          transform: translateY(-10px);
        }
        
        .fact-icon {
          transition: var(--transition-fast);
        }
        
        .fact-card:hover .fact-icon {
          transform: scale(1.1);
        }
        
        .display-1 {
          font-size: 8rem;
          font-weight: 900;
          background: linear-gradient(45deg, var(--accent-color), var(--secondary-color));
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          background-clip: text;
          text-shadow: 2px 2px 4px rgba(0,0,0,0.3);
        }
        
        @media (max-width: 768px) {
          .display-1 {
            font-size: 5rem;
          }
          
          .display-5 {
            font-size: 2rem;
          }
          
          .burger-layer {
            font-size: 1.5rem;
          }
          
          .error-actions .btn {
            width: 100%;
            margin-bottom: 1rem;
          }
        }
        
        @media (max-width: 576px) {
          .display-1 {
            font-size: 4rem;
          }
          
          .suggestion-card {
            margin-bottom: 1rem;
          }
        }
      `}</style>
    </div>
  );
};

export default NotFound;
