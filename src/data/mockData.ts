// src/data/mockData.ts
// Dominio: Droguería - Minimercado

import type { Item } from '../types';

export const ITEMS: Item[] = [
  {
    id: '1',
    name: 'Acetaminofén 500mg',
    description: 'Analgésico y antipirético para dolor leve a moderado y fiebre.',
    price: 3500,
    stock: 42,
    category: 'Analgésicos',
    requiresPrescription: false,
  },
  {
    id: '2',
    name: 'Ibuprofeno 400mg',
    description: 'Antiinflamatorio no esteroideo para dolor e inflamación.',
    price: 4200,
    stock: 25,
    category: 'Analgésicos',
    requiresPrescription: false,
  },
  {
    id: '3',
    name: 'Amoxicilina 500mg',
    description: 'Antibiótico de amplio espectro, requiere fórmula médica.',
    price: 12500,
    stock: 10,
    category: 'Antibióticos',
    requiresPrescription: true,
  },
  {
    id: '4',
    name: 'Alcohol Antiséptico 70% 250ml',
    description: 'Desinfectante de uso tópico para limpieza de heridas y superficies.',
    price: 6800,
    stock: 30,
    category: 'Cuidado personal',
    requiresPrescription: false,
  },
  {
    id: '5',
    name: 'Jabón de Tocador',
    description: 'Jabón en barra para el cuidado diario de la piel.',
    price: 2900,
    stock: 55,
    category: 'Cuidado personal',
    requiresPrescription: false,
  },
  {
    id: '6',
    name: 'Leche Entera 1L',
    description: 'Leche entera pasteurizada, ideal para toda la familia.',
    price: 4200,
    stock: 18,
    category: 'Abarrotes',
    requiresPrescription: false,
  },
  {
    id: '7',
    name: 'Arroz 1kg',
    description: 'Arroz blanco de grano largo, empaque de 1 kilogramo.',
    price: 3800,
    stock: 60,
    category: 'Abarrotes',
    requiresPrescription: false,
  },
  {
    id: '8',
    name: 'Pañales Talla M x10',
    description: 'Pañales desechables talla M, paquete de 10 unidades.',
    price: 15900,
    stock: 12,
    category: 'Bebés',
    requiresPrescription: false,
  },
];

export const FAVORITES: Item[] = [ITEMS[0], ITEMS[3], ITEMS[5]];
