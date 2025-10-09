# INTEGRACIONES.md

## Página: Catálogo de Productos

* **Ruta:** `src/components/catalog/`
* **Componente (tsx) asociado:** [`src/components/catalog/ProductCard.tsx`](src/components/catalog/ProductCard.tsx)

### Objeto de dominio: Producto

Representa la información de cada producto disponible en el catálogo del e-commerce.

### Tipo (TypeScript)

```ts
type Producto = {x
  id: string;
  image: string;
  brand: string;
  name: string;
  rating: number;
  dcto: number;
  price: number;
  priceBefore: number;
};
```
