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

Representa la información de cada producto obtenida desde el backend (API pública en AWS).
Los datos reemplazan el JSON local y se obtienen dinámicamente mediante una solicitud HTTP GET.

### Tipo (TypeScript)

```ts
export type Product = {
  id: string;
  nombre: string;
  descripcion: string;
  precio: number;
  categoria: string;
  stock: number;
  perfil: string;
  destacado: string;
  habilitado: boolean;
};
```

### Detalles de integración

| Campo                       | Descripción                                                                                |
| --------------------------- | ------------------------------------------------------------------------------------------ |
| **URL Swagger**             | [http://18.116.203.40:4000/docs/catalogo](http://18.116.203.40:4000/docs/catalogo)         |
| **Endpoint**                | `GET /catalogo/productos`                                                                  |
| **Ruta en frontend**        | `/catalogo`                                                                                |
| **Componente principal**    | `ListProduct.tsx`                                                                          |
| **Estado de integración**   | ✅ **TERMINADA**                                                                            |
| **Tarea frontend asociada** | [https://github.com/bootcamp-uchile-2025/grupo-5-frontend/issues/80]([FRONTEND]Implementar obtención de productos desde API del catálogo (integración frontend-backend)) |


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
