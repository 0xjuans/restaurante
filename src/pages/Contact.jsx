import React, { useState } from 'react';
import { Container, Row, Col, Card, Form, Button, Alert } from 'react-bootstrap';

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    subject: '',
    message: '',
    reservationDate: '',
    guests: ''
  });
  const [showAlert, setShowAlert] = useState(false);
  const [alertType, setAlertType] = useState('success');

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // Simulación de envío de formulario
    setAlertType('success');
    setShowAlert(true);
    
    // Limpiar formulario
    setFormData({
      name: '',
      email: '',
      phone: '',
      subject: '',
      message: '',
      reservationDate: '',
      guests: ''
    });

    // Ocultar alerta después de 5 segundos
    setTimeout(() => {
      setShowAlert(false);
    }, 5000);
  };

  const contactMethods = [
    {
      icon: "fas fa-phone",
      title: "Llámanos",
      description: "Habla directamente con nosotros",
      contact: "+57 1 234 5678",
      action: "tel:+5712345678"
    },
    {
      icon: "fas fa-envelope",
      title: "Envíanos un Email",
      description: "Te responderemos en 24 horas",
      contact: "info@burgerhouse.com",
      action: "mailto:info@burgerhouse.com"
    },
    {
      icon: "fab fa-whatsapp",
      title: "WhatsApp",
      description: "Chatea con nosotros al instante",
      contact: "+57 300 123 4567",
      action: "https://wa.me/573001234567"
    },
    {
      icon: "fas fa-map-marker-alt",
      title: "Visítanos",
      description: "Calle 38 #13-47, Bogotá",
      contact: "Ver en Google Maps",
      action: "https://maps.google.com"
    }
  ];

  const faqItems = [
    {
      question: "¿Necesito hacer reservación?",
      answer: "No es obligatorio, pero recomendamos hacer reservación especialmente los fines de semana para garantizar tu mesa."
    },
    {
      question: "¿Tienen opciones vegetarianas?",
      answer: "¡Por supuesto! Contamos con hamburguesas vegetarianas y veganas deliciosas, preparadas con ingredientes frescos."
    },
    {
      question: "¿Hacen domicilios?",
      answer: "Sí, tenemos servicio a domicilio en toda Bogotá. El tiempo de entrega es de 30-45 minutos aproximadamente."
    },
    {
      question: "¿Qué métodos de pago aceptan?",
      answer: "Aceptamos efectivo, tarjetas de crédito/débito, transferencias bancarias y pagos digitales como Nequi y Daviplata."
    },
    {
      question: "¿Tienen parqueadero?",
      answer: "Sí, contamos con parqueadero gratuito para nuestros clientes, así como espacios para bicicletas."
    }
  ];

  return (
    <div className="contact-page">
      {/* Header Section */}
      <section className="contact-header bg-primary-gradient text-white py-5 mt-5">
        <Container>
          <Row className="text-center">
            <Col>
              <h1 className="display-3 fw-bold mb-3 fade-in">
                Contáctanos
              </h1>
              <p className="lead fade-in" style={{animationDelay: '0.3s'}}>
                Estamos aquí para atenderte y hacer tu experiencia inolvidable
              </p>
            </Col>
          </Row>
        </Container>
      </section>

      {/* Contact Methods */}
      <section className="contact-methods py-5">
        <Container>
          <Row className="text-center mb-5">
            <Col>
              <h2 className="display-5 fw-bold text-primary-custom mb-3 slide-up">
                Múltiples Formas de Contactarnos
              </h2>
              <p className="lead text-muted slide-up">
                Elige la forma que más te convenga para comunicarte con nosotros
              </p>
            </Col>
          </Row>
          
          <Row>
            {contactMethods.map((method, index) => (
              <Col lg={3} md={6} className="mb-4" key={index}>
                <Card className={`contact-method-card h-100 text-center p-4 border-0 shadow-custom bounce-in`} 
                      style={{animationDelay: `${index * 0.1}s`}}>
                  <div className="method-icon mb-3">
                    <i className={`${method.icon} fa-3x text-primary-custom`}></i>
                  </div>
                  <Card.Title className="h5 text-dark mb-2">
                    {method.title}
                  </Card.Title>
                  <Card.Text className="text-muted mb-3">
                    {method.description}
                  </Card.Text>
                  <a 
                    href={method.action} 
                    className="btn btn-primary-custom btn-sm"
                    target={method.action.startsWith('http') ? '_blank' : '_self'}
                    rel={method.action.startsWith('http') ? 'noopener noreferrer' : ''}
                  >
                    {method.contact}
                  </a>
                </Card>
              </Col>
            ))}
          </Row>
        </Container>
      </section>

      {/* Contact Form and Info */}
      <section className="contact-form-section bg-light py-5">
        <Container>
          <Row>
            {/* Contact Form */}
            <Col lg={8} className="mb-4">
              <Card className="form-card shadow-custom border-0">
                <Card.Header className="bg-primary-gradient text-white">
                  <h4 className="mb-0">
                    <i className="fas fa-paper-plane me-2"></i>
                    Envíanos un Mensaje o Haz una Reservación
                  </h4>
                </Card.Header>
                <Card.Body className="p-4">
                  {showAlert && (
                    <Alert variant={alertType} className="mb-4">
                      <i className="fas fa-check-circle me-2"></i>
                      ¡Gracias! Tu mensaje ha sido enviado exitosamente. Te contactaremos pronto.
                    </Alert>
                  )}
                  
                  <Form onSubmit={handleSubmit}>
                    <Row>
                      <Col md={6} className="mb-3">
                        <Form.Group>
                          <Form.Label className="fw-bold">Nombre Completo *</Form.Label>
                          <Form.Control
                            type="text"
                            name="name"
                            value={formData.name}
                            onChange={handleInputChange}
                            required
                            placeholder="Tu nombre completo"
                            className="form-control-custom"
                          />
                        </Form.Group>
                      </Col>
                      <Col md={6} className="mb-3">
                        <Form.Group>
                          <Form.Label className="fw-bold">Email *</Form.Label>
                          <Form.Control
                            type="email"
                            name="email"
                            value={formData.email}
                            onChange={handleInputChange}
                            required
                            placeholder="tu@email.com"
                            className="form-control-custom"
                          />
                        </Form.Group>
                      </Col>
                    </Row>
                    
                    <Row>
                      <Col md={6} className="mb-3">
                        <Form.Group>
                          <Form.Label className="fw-bold">Teléfono</Form.Label>
                          <Form.Control
                            type="tel"
                            name="phone"
                            value={formData.phone}
                            onChange={handleInputChange}
                            placeholder="+57 300 123 4567"
                            className="form-control-custom"
                          />
                        </Form.Group>
                      </Col>
                      <Col md={6} className="mb-3">
                        <Form.Group>
                          <Form.Label className="fw-bold">Asunto</Form.Label>
                          <Form.Select
                            name="subject"
                            value={formData.subject}
                            onChange={handleInputChange}
                            className="form-control-custom"
                          >
                            <option value="">Selecciona un asunto</option>
                            <option value="reservacion">Hacer Reservación</option>
                            <option value="evento">Evento Especial</option>
                            <option value="sugerencia">Sugerencia</option>
                            <option value="queja">Queja o Reclamo</option>
                            <option value="otro">Otro</option>
                          </Form.Select>
                        </Form.Group>
                      </Col>
                    </Row>

                    {formData.subject === 'reservacion' && (
                      <Row>
                        <Col md={6} className="mb-3">
                          <Form.Group>
                            <Form.Label className="fw-bold">Fecha de Reservación</Form.Label>
                            <Form.Control
                              type="datetime-local"
                              name="reservationDate"
                              value={formData.reservationDate}
                              onChange={handleInputChange}
                              className="form-control-custom"
                            />
                          </Form.Group>
                        </Col>
                        <Col md={6} className="mb-3">
                          <Form.Group>
                            <Form.Label className="fw-bold">Número de Personas</Form.Label>
                            <Form.Select
                              name="guests"
                              value={formData.guests}
                              onChange={handleInputChange}
                              className="form-control-custom"
                            >
                              <option value="">Selecciona</option>
                              {[...Array(10)].map((_, i) => (
                                <option key={i + 1} value={i + 1}>
                                  {i + 1} {i === 0 ? 'persona' : 'personas'}
                                </option>
                              ))}
                            </Form.Select>
                          </Form.Group>
                        </Col>
                      </Row>
                    )}
                    
                    <Form.Group className="mb-4">
                      <Form.Label className="fw-bold">Mensaje *</Form.Label>
                      <Form.Control
                        as="textarea"
                        rows={5}
                        name="message"
                        value={formData.message}
                        onChange={handleInputChange}
                        required
                        placeholder="Cuéntanos cómo podemos ayudarte..."
                        className="form-control-custom"
                      />
                    </Form.Group>
                    
                    <Button type="submit" className="btn-primary-custom btn-lg w-100">
                      <i className="fas fa-paper-plane me-2"></i>
                      Enviar Mensaje
                    </Button>
                  </Form>
                </Card.Body>
              </Card>
            </Col>

            {/* Contact Info and FAQ */}
            <Col lg={4} className="mb-4">
              <Card className="info-card shadow-custom border-0 mb-4">
                <Card.Header className="bg-primary-gradient text-white">
                  <h5 className="mb-0">
                    <i className="fas fa-clock me-2"></i>
                    Horarios de Atención
                  </h5>
                </Card.Header>
                <Card.Body className="p-4">
                  <div className="schedule-item d-flex justify-content-between mb-3">
                    <span className="fw-bold">Lunes - Jueves:</span>
                    <span>11:00 AM - 10:00 PM</span>
                  </div>
                  <div className="schedule-item d-flex justify-content-between mb-3">
                    <span className="fw-bold">Viernes - Sábado:</span>
                    <span>11:00 AM - 11:00 PM</span>
                  </div>
                  <div className="schedule-item d-flex justify-content-between mb-3">
                    <span className="fw-bold">Domingo:</span>
                    <span>12:00 PM - 9:00 PM</span>
                  </div>
                  <hr />
                  <div className="contact-detail mb-2">
                    <i className="fas fa-phone text-primary-custom me-2"></i>
                    <strong>Teléfono:</strong> +57 1 234 5678
                  </div>
                  <div className="contact-detail">
                    <i className="fas fa-envelope text-primary-custom me-2"></i>
                    <strong>Email:</strong> info@burgerhouse.com
                  </div>
                </Card.Body>
              </Card>

              <Card className="faq-card shadow-custom border-0">
                <Card.Header className="bg-primary-gradient text-white">
                  <h5 className="mb-0">
                    <i className="fas fa-question-circle me-2"></i>
                    Preguntas Frecuentes
                  </h5>
                </Card.Header>
                <Card.Body className="p-4">
                  {faqItems.slice(0, 3).map((item, index) => (
                    <div key={index} className="faq-item mb-3">
                      <h6 className="text-primary-custom fw-bold mb-2">
                        {item.question}
                      </h6>
                      <p className="text-muted small mb-3">
                        {item.answer}
                      </p>
                      {index < 2 && <hr />}
                    </div>
                  ))}
                </Card.Body>
              </Card>
            </Col>
          </Row>
        </Container>
      </section>

      <style jsx>{`
        .contact-header {
          margin-top: 76px;
        }
        
        .contact-method-card {
          transition: var(--transition-fast);
          border-radius: 15px;
        }
        
        .contact-method-card:hover {
          transform: translateY(-10px);
          box-shadow: var(--shadow-heavy) !important;
        }
        
        .method-icon {
          transition: var(--transition-fast);
        }
        
        .contact-method-card:hover .method-icon {
          transform: scale(1.1);
        }
        
        .form-card,
        .info-card,
        .faq-card {
          border-radius: 15px;
          overflow: hidden;
        }
        
        .form-control-custom {
          border: 2px solid #e0e0e0;
          border-radius: 10px;
          padding: 12px 15px;
          transition: var(--transition-fast);
        }
        
        .form-control-custom:focus {
          border-color: var(--primary-color);
          box-shadow: 0 0 0 0.2rem rgba(211, 47, 47, 0.25);
        }
        
        .schedule-item {
          padding: 8px 0;
          border-bottom: 1px solid var(--light-color);
        }
        
        .schedule-item:last-child {
          border-bottom: none;
        }
        
        .contact-detail {
          font-size: 0.9rem;
          line-height: 1.6;
        }
        
        .faq-item h6 {
          font-size: 0.95rem;
        }
        
        .faq-item p {
          line-height: 1.5;
        }
        
        @media (max-width: 768px) {
          .display-3 {
            font-size: 2.5rem;
          }
          
          .display-5 {
            font-size: 2rem;
          }
          
          .contact-method-card {
            margin-bottom: 2rem;
          }
        }
      `}</style>
    </div>
  );
};

export default Contact;
