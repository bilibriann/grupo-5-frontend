## Página: Catálogo de Productos

* **Ruta:** `/pages`
* **Componente (tsx) asociado:** [`src/pages/CatalogPage.tsx`](src/pages/Catalogo/Catalogo.tsx)

### Objeto de dominio: Producto

Representa la información de cada producto disponible en el catálogo del e-commerce.

### Tipo (TypeScript)

```ts
type Producto = {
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
