export type User = {
  id: number;
  correo: string;
  nombre: string;
  perfil: "DEFAULT" | "ADMIN";
}