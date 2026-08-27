// src/types/index.ts
// Dominio: Droguería - Minimercado

export interface Item {
  id: string;
  name: string;
  description: string;
  price: number;
  stock: number;
  category: string;
  requiresPrescription: boolean;
}
