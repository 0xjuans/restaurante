import React from 'react';
import { Container, Row, Col } from 'react-bootstrap';
import { Link } from 'react-router-dom';

const Footer = () => {
  return (
    <footer className="bg-dark text-white py-5 mt-auto">
      <Container>
        <Row>
          <Col lg={4} md={6} className="mb-4">
            <h5 className="text-accent mb-3">
              <i className="fas fa-hamburger me-2"></i>
              BurgerHouse
            </h5>
            <p className="text-light">
              Las mejores hamburguesas artesanales de la ciudad. 
              Ingredientes frescos, sabores únicos y una experiencia 
              gastronómica inolvidable.
            </p>
            <div className="social-links">
              <a href="#" className="text-white me-3 social-icon">
                <i className="fab fa-facebook-f"></i>
              </a>
              <a href="#" className="text-white me-3 social-icon">
                <i className="fab fa-instagram"></i>
              </a>
              <a href="#" className="text-white me-3 social-icon">
                <i className="fab fa-twitter"></i>
              </a>
              <a href="#" className="text-white social-icon">
                <i className="fab fa-whatsapp"></i>
              </a>
            </div>
          </Col>
          
          <Col lg={2} md={6} className="mb-4">
            <h6 className="text-accent mb-3">Enlaces Rápidos</h6>
            <ul className="list-unstyled">
              <li className="mb-2">
                <Link to="/" className="text-light footer-link">
                  <i className="fas fa-home me-2"></i>Inicio
                </Link>
              </li>
              <li className="mb-2">
                <Link to="/menu" className="text-light footer-link">
                  <i className="fas fa-utensils me-2"></i>Menú
                </Link>
              </li>
              <li className="mb-2">
                <Link to="/about" className="text-light footer-link">
                  <i className="fas fa-info-circle me-2"></i>Nosotros
                </Link>
              </li>
              <li className="mb-2">
                <Link to="/contact" className="text-light footer-link">
                  <i className="fas fa-envelope me-2"></i>Contacto
                </Link>
              </li>
            </ul>
          </Col>
          
          <Col lg={3} md={6} className="mb-4">
            <h6 className="text-accent mb-3">Horarios</h6>
            <div className="schedule">
              <div className="d-flex justify-content-between mb-2">
                <span>Lunes - Jueves:</span>
                <span>11:00 AM - 10:00 PM</span>
              </div>
              <div className="d-flex justify-content-between mb-2">
                <span>Viernes - Sábado:</span>
                <span>11:00 AM - 11:00 PM</span>
              </div>
              <div className="d-flex justify-content-between mb-2">
                <span>Domingo:</span>
                <span>12:00 PM - 9:00 PM</span>
              </div>
            </div>
          </Col>
          
          <Col lg={3} md={6} className="mb-4">
            <h6 className="text-accent mb-3">Contacto</h6>
            <div className="contact-info">
              <div className="mb-2">
                <i className="fas fa-map-marker-alt text-primary-custom me-2"></i>
                <span>Calle 38 #13-47, Bogotá</span>
              </div>
              <div className="mb-2">
                <i className="fas fa-phone text-primary-custom me-2"></i>
                <span>+57 1 234 5678</span>
              </div>
              <div className="mb-2">
                <i className="fas fa-envelope text-primary-custom me-2"></i>
                <span>info@burgerhouse.com</span>
              </div>
              <div className="mb-2">
                <i className="fas fa-globe text-primary-custom me-2"></i>
                <span>www.burgerhouse.com</span>
              </div>
            </div>
          </Col>
        </Row>
        
        <hr className="my-4" style={{borderColor: 'var(--primary-color)'}} />
        
        <Row className="align-items-center">
          <Col md={6}>
            <p className="mb-0 text-center text-md-start">
              &copy; 2025 BurgerHouse. Todos los derechos reservados.
            </p>
          </Col>
          <Col md={6}>
            <p className="mb-0 text-center text-md-end">
              Hecho con <i className="fas fa-heart text-primary-custom"></i> y React Router
            </p>
          </Col>
        </Row>
      </Container>

      <style jsx>{`
        .social-icon {
          display: inline-block;
          width: 40px;
          height: 40px;
          line-height: 40px;
          text-align: center;
          border-radius: 50%;
          background: linear-gradient(135deg, var(--primary-color), var(--secondary-color));
          transition: all 0.3s ease;
          text-decoration: none;
        }
        
        .social-icon:hover {
          transform: translateY(-3px) scale(1.1);
          box-shadow: 0 5px 15px rgba(211, 47, 47, 0.4);
          color: white !important;
        }
        
        .footer-link {
          text-decoration: none;
          transition: all 0.3s ease;
        }
        
        .footer-link:hover {
          color: var(--accent-color) !important;
          transform: translateX(5px);
        }
        
        .schedule {
          font-size: 0.9rem;
        }
        
        .contact-info {
          font-size: 0.9rem;
        }
        
        .contact-info i {
          width: 20px;
        }
      `}</style>
    </footer>
  );
};

export default Footer;
