// ============================================================
// MOCK DATA — src/data/mockData.ts
// Dominio: Droguería - Minimercado
// ============================================================

import { Producto } from '../types';

export const MOCK_ITEMS: Producto[] = [
  {
    id: '1',
    name: 'Acetaminofén 500mg',
    subtitle: 'Analgésicos',
    imageUri: 'https://cpimg.tistatic.com/07216030/b/5/Acetaminofen-Tablets-500-mg.jpg',
    price: 3500,
    stock: 42,
  },
  {
    id: '2',
    name: 'Alcohol Antiséptico 70% 250ml',
    subtitle: 'Cuidado personal',
    imageUri: 'https://pasteurio.vtexassets.com/arquivos/ids/199510/Salud-y-Medicamentos-Alcohol-desinfectantes-y-Antisep_Jgb_Pasteur_161016_botella_02.jpg?v=638552453418530000',
    price: 6800,
    stock: 30,
  },
  {
    id: '3',
    name: 'Leche Entera 1L',
    subtitle: 'Abarrotes',
    imageUri: 'https://jumbocolombiaio.vtexassets.com/arquivos/ids/486062-800-800?v=638198735758300000&width=800&height=800&aspect=true',
    price: 4200,
    stock: 18,
  },
  {
    id: '4',
    name: 'Jabón de Tocador',
    subtitle: 'Aseo personal',
    imageUri: 'https://tse3.mm.bing.net/th/id/OIP.RGGd44fCsABT7u3Eww_8IAHaHa?r=0&rs=1&pid=ImgDetMain&o=7&rm=3',
    price: 2900,
    stock: 55,
  },
];
