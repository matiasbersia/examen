export interface pedidoProducto{
    id:number,
    id_pedido:number,
    id_producto:number,
    cantidad:number
    [key: string]: number;
}