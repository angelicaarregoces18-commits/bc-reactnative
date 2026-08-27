# Semana 03 — Navegación con React Navigation 7

## Dominio

**Droguería - Minimercado**: catálogo de productos con nombre, descripción, precio, stock, categoría e indicador de si requiere fórmula médica.

## Implementación

- **Tab Navigator** con pestañas `Catálogo` (Home) y `Favoritos`.
- **Stack anidado** dentro de `Home`: de la lista de productos (`HomeList`) al detalle (`HomeDetail`).
- **Params tipados**: `id`, `name`, `description`, `price`, `stock`, `category`, `requiresPrescription`.
- Iconos de `Ionicons` en el Tab Bar (`home`/`home-outline`, `heart`/`heart-outline`), con `tabBarActiveTintColor` en `#61DAFB`.
- Título de la pantalla de detalle se lee dinámicamente del nombre del producto.

## Cómo ejecutar

```bash
pnpm install
pnpm start
```

Seleccionar simulador iOS (`i`) o Android (`a`) en el menú de Expo CLI.

## Capturas

_Agregar aquí las capturas de Home, Detail y Favorites._
