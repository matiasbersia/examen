export interface Usuario {
  id?: number,
  email: string,        
  contra: string,    
  id_rol: number,
  [key: string]: string | number | undefined;
}