// src/navigation/types.ts
// Tipos de parámetros para cada navigator.

// ============================================
// TAB NAVIGATOR — pantallas de nivel raíz
// ============================================

export type RootTabParamList = {
  Home: undefined;
  Favorites: undefined;
};

// ============================================
// STACK NAVIGATOR — anidado dentro de la pestaña Home
// ============================================

export type HomeStackParamList = {
  HomeList: undefined;
  // Params que recibe el detalle — datos del producto de droguería-minimercado
  HomeDetail: {
    id: string;
    name: string;
    description: string;
    price: number;
    stock: number;
    category: string;
    requiresPrescription: boolean;
  };
};
