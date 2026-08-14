// ============================================================
// TYPES — src/types/index.ts
// Dominio: Droguería - Minimercado
// ============================================================

export interface Producto {
  id: string;
  name: string;
  imageUri: string;
  subtitle: string; // categoría del producto, ej. "Analgésicos", "Aseo personal"
  price: number;
  stock: number;
}
