// Importar imágenes
import burger1 from '../assets/img/naturaleza-muerta-deliciosa-hamburguesa-americana_23-2149637291.jpg';
import burger2 from '../assets/img/naturaleza-muerta-deliciosa-hamburguesa-americana_23-2149637301.jpg';
import burger3 from '../assets/img/hamburguesa-vista-frontal-soporte_141793-15542.jpg';
import burger4 from '../assets/img/primer-plano-sabrosa-hamburguesa-casera-papas-fritas-llamas-fuego_392865-54.jpg';
import burger5 from '../assets/img/hamburguesa-papas-fritas_1156651-728.jpg';
import burger6 from '../assets/img/hamburguesa-papas-fritas-plato-negro_1150679-11.jpg';
import burger7 from '../assets/img/hamburgues-pescado-bliss_1302875-5480.jpg';
import burger8 from '../assets/img/closeup-foto-hamburguesa-tocino-queso-taza-cafe-roja_181624-4345.jpg';

const menuData = {
  hamburguesas: [
    {
      id: 1,
      name: "Burger Clásica",
      description: "Nuestra hamburguesa tradicional con carne de res jugosa, queso cheddar derretido, lechuga fresca, tomate y nuestra salsa especial de la casa.",
      price: "$15.000",
      image: burger1,
      ingredients: ["Carne de res 150g", "Queso cheddar", "Lechuga", "Tomate", "Salsa especial", "Pan brioche"],
      rating: 5,
      popular: true
    },
    {
      id: 2,
      name: "Burger Premium Angus",
      description: "Carne Angus premium de 200g, queso gourmet suizo, cebolla caramelizada, tocino crujiente y salsa de trufa.",
      price: "$22.000",
      image: burger2,
      ingredients: ["Carne Angus 200g", "Queso suizo", "Cebolla caramelizada", "Tocino", "Salsa de trufa", "Pan artesanal"],
      rating: 5,
      new: true
    },
    {
      id: 3,
      name: "BBQ Bacon Burger",
      description: "Carne a la parrilla con salsa BBQ ahumada, aros de cebolla crujientes, tocino y queso cheddar maduro.",
      price: "$18.000",
      image: burger3,
      ingredients: ["Carne a la parrilla 150g", "Salsa BBQ", "Aros de cebolla", "Tocino", "Queso cheddar maduro"],
      rating: 4.8
    },
    {
      id: 4,
      name: "Spicy Fire Burger",
      description: "Para los amantes del picante: carne especiada, jalapeños, salsa chipotle, queso pepper jack y cebolla morada.",
      price: "$19.000",
      image: burger4,
      ingredients: ["Carne especiada 150g", "Jalapeños", "Salsa chipotle", "Queso pepper jack", "Cebolla morada"],
      rating: 4.7,
      spicy: true
    },
    {
      id: 5,
      name: "Mushroom Swiss Burger",
      description: "Carne jugosa con champiñones salteados, queso suizo derretido, cebolla grillada y salsa de hongos.",
      price: "$17.000",
      image: burger5,
      ingredients: ["Carne de res 150g", "Champiñones", "Queso suizo", "Cebolla grillada", "Salsa de hongos"],
      rating: 4.6
    },
    {
      id: 6,
      name: "Black Burger",
      description: "Hamburguesa con pan negro de carbón activado, carne wagyu, queso cheddar negro y vegetales frescos.",
      price: "$25.000",
      image: burger6,
      ingredients: ["Carne wagyu 180g", "Pan negro", "Queso cheddar negro", "Lechuga", "Tomate", "Salsa negra"],
      rating: 4.9,
      new: true
    },
    {
      id: 7,
      name: "Fish Burger Deluxe",
      description: "Filete de salmón fresco grillado, aguacate, lechuga, tomate y salsa tártara casera en pan integral.",
      price: "$20.000",
      image: burger7,
      ingredients: ["Salmón fresco 150g", "Aguacate", "Lechuga", "Tomate", "Salsa tártara", "Pan integral"],
      rating: 4.5
    },
    {
      id: 8,
      name: "Bacon Cheese Deluxe",
      description: "Doble carne, doble queso, tocino extra crujiente, lechuga, tomate y nuestra salsa especial mejorada.",
      price: "$24.000",
      image: burger8,
      ingredients: ["Doble carne 300g", "Doble queso", "Tocino extra", "Lechuga", "Tomate", "Salsa especial"],
      rating: 4.8,
      popular: true
    }
  ],

  acompañamientos: [
    {
      id: 9,
      name: "Papas Fritas Clásicas",
      description: "Papas cortadas a mano, doradas y crujientes, sazonadas con sal marina.",
      price: "$8.000",
      image: burger5,
      ingredients: ["Papas frescas", "Sal marina", "Aceite vegetal"],
      rating: 4.7
    },
    {
      id: 10,
      name: "Papas Cargadas",
      description: "Papas fritas cubiertas con queso cheddar derretido, tocino crujiente y cebollín fresco.",
      price: "$12.000",
      image: burger6,
      ingredients: ["Papas fritas", "Queso cheddar", "Tocino", "Cebollín", "Crema agria"],
      rating: 4.8,
      popular: true
    },
    {
      id: 11,
      name: "Aros de Cebolla",
      description: "Aros de cebolla empanizados y fritos hasta quedar dorados y crujientes.",
      price: "$9.000",
      image: burger3,
      ingredients: ["Cebolla blanca", "Empanizado especial", "Harina", "Especias"],
      rating: 4.6
    },
    {
      id: 12,
      name: "Ensalada César",
      description: "Lechuga romana fresca, crutones, queso parmesano y aderezo césar casero.",
      price: "$10.000",
      image: burger1,
      ingredients: ["Lechuga romana", "Crutones", "Queso parmesano", "Aderezo césar"],
      rating: 4.4
    }
  ],

  bebidas: [
    {
      id: 13,
      name: "Coca-Cola",
      description: "Refresco clásico bien frío.",
      price: "$4.000",
      image: burger8,
      rating: 4.5
    },
    {
      id: 14,
      name: "Limonada Natural",
      description: "Limonada fresca preparada con limones naturales y menta.",
      price: "$6.000",
      image: burger2,
      ingredients: ["Limón natural", "Agua", "Azúcar", "Menta fresca"],
      rating: 4.7,
      popular: true
    },
    {
      id: 15,
      name: "Malteada de Vainilla",
      description: "Cremosa malteada de vainilla con helado artesanal y crema batida.",
      price: "$8.000",
      image: burger4,
      ingredients: ["Helado de vainilla", "Leche", "Crema batida", "Esencia de vainilla"],
      rating: 4.8
    },
    {
      id: 16,
      name: "Cerveza Artesanal",
      description: "Cerveza rubia artesanal de la casa, perfecta para acompañar.",
      price: "$7.000",
      image: burger7,
      rating: 4.6
    }
  ],

  postres: [
    {
      id: 17,
      name: "Brownie con Helado",
      description: "Brownie de chocolate tibio servido con helado de vainilla y salsa de chocolate.",
      price: "$9.000",
      image: burger1,
      ingredients: ["Brownie casero", "Helado de vainilla", "Salsa de chocolate", "Nueces"],
      rating: 4.9,
      popular: true
    },
    {
      id: 18,
      name: "Cheesecake de Frutos Rojos",
      description: "Suave cheesecake con base de galleta y cobertura de frutos rojos frescos.",
      price: "$10.000",
      image: burger3,
      ingredients: ["Queso crema", "Base de galleta", "Frutos rojos", "Mermelada"],
      rating: 4.7
    },
    {
      id: 19,
      name: "Helado Artesanal",
      description: "Helado artesanal en sabores: vainilla, chocolate, fresa o cookies & cream.",
      price: "$6.000",
      image: burger5,
      ingredients: ["Leche fresca", "Crema", "Saborizantes naturales"],
      rating: 4.6
    },
    {
      id: 20,
      name: "Tres Leches",
      description: "Tradicional torta tres leches con canela y una cereza al marasquino.",
      price: "$8.000",
      image: burger2,
      ingredients: ["Bizcocho", "Tres leches", "Canela", "Cereza"],
      rating: 4.8
    }
  ]
};

export default menuData;
