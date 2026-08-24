import { Item } from '../types';

// ============================================
// MOCK DATA — Semana 02
// Dominio: Droguería - Minimercado
// ============================================

export const PRODUCTS: Item[] = [
  { id: '1', name: 'Acetaminofén 500mg', price: 3500, stock: 42, category: 'Analgésicos', available: true },
  { id: '2', name: 'Ibuprofeno 400mg', price: 4200, stock: 25, category: 'Analgésicos', available: true },
  { id: '3', name: 'Alcohol Antiséptico 70% 250ml', price: 6800, stock: 30, category: 'Cuidado personal', available: true },
  { id: '4', name: 'Jabón de Tocador', price: 2900, stock: 55, category: 'Cuidado personal', available: true },
  { id: '5', name: 'Crema Dental 90g', price: 5200, stock: 20, category: 'Cuidado personal', available: true },
  { id: '6', name: 'Leche Entera 1L', price: 4200, stock: 18, category: 'Abarrotes', available: true },
  { id: '7', name: 'Arroz 1kg', price: 3800, stock: 60, category: 'Abarrotes', available: true },
  { id: '8', name: 'Panela 500g', price: 2600, stock: 0, category: 'Abarrotes', available: false },
  { id: '9', name: 'Detergente en Polvo 1kg', price: 8900, stock: 15, category: 'Aseo del hogar', available: true },
  { id: '10', name: 'Lavaloza 500ml', price: 4500, stock: 22, category: 'Aseo del hogar', available: true },
  { id: '11', name: 'Pañales Talla M x10', price: 15900, stock: 12, category: 'Bebés', available: true },
  { id: '12', name: 'Toallitas Húmedas x50', price: 7200, stock: 0, category: 'Bebés', available: false },
];
