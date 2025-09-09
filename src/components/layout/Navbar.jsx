import React, { useState, useEffect } from 'react';
import { Navbar, Nav, Container } from 'react-bootstrap';
import { LinkContainer } from 'react-router-bootstrap';
import { useLocation } from 'react-router-dom';

const CustomNavbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      const isScrolled = window.scrollY > 50;
      setScrolled(isScrolled);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <Navbar 
      expand="lg" 
      fixed="top" 
      className={`custom-navbar ${scrolled ? 'scrolled' : ''}`}
      style={{
        backgroundColor: scrolled ? 'rgba(44, 44, 44, 0.95)' : 'rgba(44, 44, 44, 0.8)',
        transition: 'all 0.3s ease',
        backdropFilter: scrolled ? 'blur(10px)' : 'blur(5px)',
        boxShadow: scrolled ? '0 2px 20px rgba(0, 0, 0, 0.1)' : '0 2px 10px rgba(0, 0, 0, 0.05)'
      }}
    >
      <Container>
        <LinkContainer to="/">
          <Navbar.Brand className="brand-custom">
            <i className="fas fa-hamburger me-2 text-accent"></i>
            <span className="fw-bold text-white">BurgerHouse</span>
          </Navbar.Brand>
        </LinkContainer>
        
        <Navbar.Toggle aria-controls="basic-navbar-nav" className="border-0">
          <span className="navbar-toggler-icon-custom">
            <i className="fas fa-bars text-white"></i>
          </span>
        </Navbar.Toggle>
        
        <Navbar.Collapse id="basic-navbar-nav">
          <Nav className="ms-auto">
            <LinkContainer to="/">
              <Nav.Link className={`nav-link-custom ${location.pathname === '/' ? 'active' : ''}`}>
                <i className="fas fa-home me-1"></i>
                Inicio
              </Nav.Link>
            </LinkContainer>
            
            <LinkContainer to="/menu">
              <Nav.Link className={`nav-link-custom ${location.pathname === '/menu' ? 'active' : ''}`}>
                <i className="fas fa-utensils me-1"></i>
                Menú
              </Nav.Link>
            </LinkContainer>
            
            <LinkContainer to="/about">
              <Nav.Link className={`nav-link-custom ${location.pathname === '/about' ? 'active' : ''}`}>
                <i className="fas fa-info-circle me-1"></i>
                Nosotros
              </Nav.Link>
            </LinkContainer>
            
            <LinkContainer to="/location">
              <Nav.Link className={`nav-link-custom ${location.pathname === '/location' ? 'active' : ''}`}>
                <i className="fas fa-map-marker-alt me-1"></i>
                Ubicación
              </Nav.Link>
            </LinkContainer>
            
            <LinkContainer to="/contact">
              <Nav.Link className={`nav-link-custom ${location.pathname === '/contact' ? 'active' : ''}`}>
                <i className="fas fa-envelope me-1"></i>
                Contacto
              </Nav.Link>
            </LinkContainer>
          </Nav>
        </Navbar.Collapse>
      </Container>

      <style jsx>{`
        .brand-custom {
          font-size: 1.8rem;
          transition: all 0.3s ease;
          text-shadow: 2px 2px 4px rgba(0, 0, 0, 0.5);
        }
        
        .brand-custom:hover {
          transform: scale(1.05);
        }
        
        .nav-link-custom {
          color: white !important;
          font-weight: 500;
          margin: 0 10px;
          padding: 8px 16px !important;
          border-radius: 20px;
          transition: all 0.3s ease;
          position: relative;
          text-shadow: 1px 1px 2px rgba(0, 0, 0, 0.5);
        }
        
        .nav-link-custom:hover {
          background: linear-gradient(135deg, var(--primary-color), var(--secondary-color));
          transform: translateY(-2px);
          box-shadow: 0 4px 15px rgba(211, 47, 47, 0.3);
        }
        
        .nav-link-custom.active {
          background: var(--accent-color);
          color: var(--dark-color) !important;
          font-weight: 600;
        }
        
        .navbar-toggler-icon-custom {
          font-size: 1.2rem;
        }
        
        @media (max-width: 991px) {
          .nav-link-custom {
            margin: 5px 0;
            text-align: center;
          }
        }
      `}</style>
    </Navbar>
  );
};

export default CustomNavbar;
