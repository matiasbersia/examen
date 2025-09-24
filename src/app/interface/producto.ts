export interface producto{
    id:number,
    nombre:string,
    img:string,
    precio_unitario:number,
    stock:number
    [key: string]: string | number;

}