// ============================================
// TYPES — Semana 02
// Dominio: Droguería - Minimercado
// ============================================

export type ItemCategory =
  | 'Analgésicos'
  | 'Cuidado personal'
  | 'Abarrotes'
  | 'Aseo del hogar'
  | 'Bebés';

export interface Item {
  id: string;
  /** Nombre o título principal del elemento */
  name: string;
  price: number;
  stock: number;
  category: ItemCategory;
  available: boolean;
}
