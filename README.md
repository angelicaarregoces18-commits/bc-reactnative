# Semana 04 — Estado Global con Zustand

## Dominio

**Droguería - Minimercado**: catálogo de productos con nombre, descripción, precio, stock, categoría e indicador de fórmula médica.

## Implementación

- **Tab Navigator**: `Catálogo` (Home, con Stack anidado) y `Carrito` (Saved).
- **`useCartStore`** (Zustand): `items`, `addItem` (sin duplicados), `removeItem`, `clearAll`, `isItemSaved`.
- **Badge en tiempo real** en la pestaña Carrito con el conteo de productos, leído con un selector específico (`state.items.length`), sin prop drilling.
- **DetailScreen**: botón "Agregar al carrito" / "En el carrito" que lee y escribe el store con selectores individuales (`isItemSaved`, `addItem`, `removeItem`).
- **SavedScreen (Carrito)**: lista de productos agregados, botón para quitar uno o "Limpiar todo".

## Cómo ejecutar

```bash
pnpm install
pnpm start
```

## Capturas

_Agregar aquí las capturas de Home, Detail y Saved (Carrito)._
