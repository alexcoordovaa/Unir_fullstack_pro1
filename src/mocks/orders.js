export const orders = [
  {
    id: 'ORD-001',
    userId: '1',
    date: '2024-11-10',
    total: 37.98,
    status: 'Entregado',
    items: [
      { bookId: '1', title: 'Cien años de soledad', quantity: 1, price: 18.99 },
      { bookId: '4', title: '1984', quantity: 1, price: 12.99 },
      { bookId: '5', title: 'El principito', quantity: 1, price: 6.00 },
    ],
  },
  {
    id: 'ORD-002',
    userId: '1',
    date: '2024-12-03',
    total: 45.49,
    status: 'Entregado',
    items: [
      { bookId: '3', title: 'El nombre del viento', quantity: 1, price: 22.50 },
      { bookId: '14', title: 'El alquimista', quantity: 1, price: 13.99 },
      { bookId: '16', title: 'La metamorfosis', quantity: 1, price: 8.99 },
      { bookId: '5', title: 'El principito', quantity: 1, price: 0.01 },
    ],
  },
  {
    id: 'ORD-003',
    userId: '1',
    date: '2025-01-18',
    total: 62.48,
    status: 'En camino',
    items: [
      { bookId: '11', title: 'Dune', quantity: 2, price: 23.99 },
      { bookId: '17', title: 'Fahrenheit 451', quantity: 1, price: 13.50 },
    ],
  },
  {
    id: 'ORD-004',
    userId: '1',
    date: '2025-02-05',
    total: 32.98,
    status: 'Procesando',
    items: [
      { bookId: '9', title: 'La sombra del viento', quantity: 1, price: 17.99 },
      { bookId: '15', title: 'Orgullo y prejuicio', quantity: 1, price: 11.99 },
    ],
  },
  {
    id: 'ORD-005',
    userId: '1',
    date: '2025-03-20',
    total: 54.98,
    status: 'Pendiente',
    items: [
      { bookId: '20', title: 'Los pilares de la tierra', quantity: 1, price: 24.99 },
      { bookId: '10', title: 'Sapiens: De animales a dioses', quantity: 1, price: 21.99 },
    ],
  },
]
