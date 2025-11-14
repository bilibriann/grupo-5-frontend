// export type Product = {
//   id: string;
//   image: string;
//   brand: string;
//   name: string;
//   rating: number;
//   dcto: number;
//   price: number;
//   priceBefore: number;
// };
export interface Product {
  id: string;
  nombre: string;
  descripcion: string;
  precio: number;
  categoria: string;
  stock: number;
  perfil: string;
  destacado: string;
  habilitado: boolean;
}