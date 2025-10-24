# INTEGRACIONES.md

## Página: Login

* **Ruta:** `src/components/login/`
* **Componente (tsx) asociado:** [`src/components/login/Login.tsx`](src/components/login/Login.tsx)

### Objeto de dominio: CredentialsProps

Representa la información de inicio de sesión del e-commerce.

### Tipo (TypeScript)

```ts
type CredentialsProps = { 
  email: string,
  password: string
}
```

## Página: Catálogo de Productos

* **Ruta:** `src/components/catalog/`
* **Componente (tsx) asociado:** [`src/components/catalog/ProductCard.tsx`](src/components/catalog/ProductCard.tsx)

### Objeto de dominio: ProductProps

Representa la información de cada card de producto en el catálogo del e-commerce.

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
}
```

## Página: Detalle del producto

* **Ruta:** `src/components/product/`
* **Componente (tsx) asociado:** [`src/components/catalog/ProductCardDetail.tsx`](src/components/product/ProductCardDetail.tsx)

### Objeto de dominio: ProductDetailProps

Representa la información del detalle de un producto disponible en el catálogo del e-commerce.

### Tipo (TypeScript)

```ts
type ProductDetailProps = {
  id: string,
  images: string[],
  brand: string,
  name: string,
  specs: string[],
  feature: string[],
  description: string,
  video: string,
  dcto: number,
  price: number,
  priceBefore: number
}
```
