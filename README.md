# Semana 02 — App de Listas con Búsqueda

## Dominio

**Droguería - Minimercado**: catálogo de productos (medicamentos, cuidado personal, abarrotes, aseo del hogar y bebés) con nombre, precio, stock, categoría y disponibilidad. La app permite buscar un producto por nombre en tiempo real sobre una lista de 12 items.

## Cómo ejecutar

```bash
pnpm install
pnpm start
```

Luego escanea el QR con Expo Go (Android) o la cámara (iOS).

## Capturas

![alt text](image.png)

## Decisiones de diseño

- Color de acento cambiado a verde (`#3fb950`) en vez del azul por defecto del theme, para transmitir la idea de salud/farmacia.
- Se muestra "Agotado" en vez del número de stock cuando `available` es `false`, para que el estado se lea de un vistazo sin tener que interpretar el número.
- El badge de categoría usa el color de acento para que las 5 categorías (Analgésicos, Cuidado personal, Abarrotes, Aseo del hogar, Bebés) sean fáciles de distinguir visualmente en la lista.
