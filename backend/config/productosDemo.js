/**
 * Catálogo de comida con categorías para ShopEasy.
 */
const PRODUCTOS_DEMO = [
  // === PIZZAS ===
  {
    id: 1,
    nombre: 'Pizza Margarita',
    descripcion: 'Masa fina, mozzarella fresca, tomate y albahaca. Clásica y deliciosa.',
    precio: 12.99,
    stock: 40,
    categoria: 'Pizzas',
    imagen: 'https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?auto=format&fit=crop&w=600&q=80',
  },
  {
    id: 2,
    nombre: 'Pizza Pepperoni',
    descripcion: 'Generosa capa de pepperoni sobre mozzarella derretida. Irresistible.',
    precio: 14.99,
    stock: 35,
    categoria: 'Pizzas',
    imagen: 'https://images.unsplash.com/photo-1628840042765-356cda07504e?auto=format&fit=crop&w=600&q=80',
  },
  // === HAMBURGUESAS ===
  {
    id: 3,
    nombre: 'Hamburguesa Clásica',
    descripcion: 'Carne 150g, queso cheddar, lechuga, tomate y pan brioche tostado.',
    precio: 9.50,
    stock: 60,
    categoria: 'Hamburguesas',
    imagen: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=600&q=80',
  },
  {
    id: 4,
    nombre: 'Doble Smash Burger',
    descripcion: 'Dos patties de carne aplastada, doble cheddar, cebolla caramelizada y salsa especial.',
    precio: 13.50,
    stock: 45,
    categoria: 'Hamburguesas',
    imagen: 'https://images.unsplash.com/photo-1553979459-d2229ba7433b?auto=format&fit=crop&w=600&q=80',
  },
  // === ENSALADAS ===
  {
    id: 5,
    nombre: 'Ensalada Bowl',
    descripcion: 'Mix de lechugas, aguacate, garbanzos, zanahoria y vinagreta de limón.',
    precio: 8.25,
    stock: 35,
    categoria: 'Ensaladas',
    imagen: 'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?auto=format&fit=crop&w=600&q=80',
  },
  {
    id: 6,
    nombre: 'César con Pollo',
    descripcion: 'Lechuga romana, pollo a la plancha, crutones y aderezo César casero.',
    precio: 10.50,
    stock: 30,
    categoria: 'Ensaladas',
    imagen: 'https://images.unsplash.com/photo-1546793665-c74683f339c1?auto=format&fit=crop&w=600&q=80',
  },
  // === PASTAS ===
  {
    id: 7,
    nombre: 'Pasta Carbonara',
    descripcion: 'Spaghetti con bacon crujiente, huevo y queso parmesano recién rallado.',
    precio: 11.00,
    stock: 28,
    categoria: 'Pastas',
    imagen: 'https://images.unsplash.com/photo-1621996346565-e3dbc646d9a9?auto=format&fit=crop&w=600&q=80',
  },
  {
    id: 8,
    nombre: 'Lasaña de la Casa',
    descripcion: 'Capas de pasta fresca, carne molida, salsa bechamel y queso gratinado.',
    precio: 13.00,
    stock: 20,
    categoria: 'Pastas',
    imagen: 'https://images.unsplash.com/photo-1574894709920-11b28e7367e3?auto=format&fit=crop&w=600&q=80',
  },
  // === SUSHI ===
  {
    id: 9,
    nombre: 'Bandeja de Sushi',
    descripcion: '12 piezas variadas: salmón, atún y pepino. Soja y wasabi incluidos.',
    precio: 18.99,
    stock: 15,
    categoria: 'Sushi',
    imagen: 'https://images.unsplash.com/photo-1579584425555-c3ce17fd4351?auto=format&fit=crop&w=600&q=80',
  },
  {
    id: 10,
    nombre: 'Roll California',
    descripcion: '8 piezas de cangrejo, aguacate y pepino. Ajonjolí tostado por encima.',
    precio: 11.99,
    stock: 25,
    categoria: 'Sushi',
    imagen: 'https://images.unsplash.com/photo-1617196034183-421b4040ed20?auto=format&fit=crop&w=600&q=80',
  },
  // === POSTRES ===
  {
    id: 11,
    nombre: 'Brownie de Chocolate',
    descripcion: 'Brownie caliente con nueces, helado de vainilla y salsa de chocolate.',
    precio: 6.50,
    stock: 50,
    categoria: 'Postres',
    imagen: 'https://images.unsplash.com/photo-1607920592519-bab2a80efd35?auto=format&fit=crop&w=600&q=80',
  },
  {
    id: 12,
    nombre: 'Tiramisú',
    descripcion: 'Postre italiano con capas de bizcocho, café, mascarpone y cacao en polvo.',
    precio: 7.25,
    stock: 30,
    categoria: 'Postres',
    imagen: 'https://images.unsplash.com/photo-1571877227200-a0d98ea607e9?auto=format&fit=crop&w=600&q=80',
  },
  // === BEBIDAS ===
  {
    id: 13,
    nombre: 'Café Especialidad',
    descripcion: 'Grano arabica tostado medio. Presentación en americano, latte o capuchino.',
    precio: 4.50,
    stock: 100,
    categoria: 'Bebidas',
    imagen: 'https://images.unsplash.com/photo-1509042239860-f550ce710b93?auto=format&fit=crop&w=600&q=80',
  },
  {
    id: 14,
    nombre: 'Smoothie Tropical',
    descripcion: 'Mango, piña, maracuyá y leche de coco. Fresco y natural, sin azúcar añadida.',
    precio: 5.50,
    stock: 60,
    categoria: 'Bebidas',
    imagen: 'https://images.unsplash.com/photo-1505252585461-04db1eb84625?auto=format&fit=crop&w=600&q=80',
  },
];

module.exports = { PRODUCTOS_DEMO };
