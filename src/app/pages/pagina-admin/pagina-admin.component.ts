import { Component, EventEmitter, OnInit, Output } from '@angular/core';
import { NavBarAdminComponent } from '../../components/nav-bar-admin/nav-bar-admin.component';
import { InterfazComponent } from './interfaz/interfaz.component';
import { TableComponent } from '../../components/table/table.component';
import { PedidoProductoService } from '../../service/pedido-producto.service';
import { ProductoService } from '../../service/producto.service';
import { PedidoService } from '../../service/pedido.service';
import { producto } from '../../interface/producto';
import { pedidos } from '../../interface/pedidos';
import { pedidoProducto } from '../../interface/pedido-producto';
import { NgIf } from "@angular/common";

@Component({
  selector: 'app-pagina-admin',
  standalone: true,
  imports: [NavBarAdminComponent, InterfazComponent, TableComponent, NgIf],
  templateUrl: './pagina-admin.component.html',
  styleUrl: './pagina-admin.component.css'
})
export class PaginaAdminComponent implements OnInit {

  seleccion_tabla: 'productos' | 'pedidos' = 'productos';
  
  @Output() seleccionarPedidoEvent = new EventEmitter<number>();

  productos: producto[] = [];
  pedidos: pedidos[] = [];
  pedidoProducto: pedidoProducto[] = [];
  inputIdPedido: number = 0;

  datosTabla: producto[] | pedidos[] | pedidoProducto[] = [];

  rol: string = "admin";

  columnasProductos = ['id', 'nombre', 'img', 'precio_unitario', 'stock'];
  columnasPedidos = ['id', 'id_usuario', 'fecha', 'total'];
  columnasPedidoProducto = ['id_pedido', 'id_producto', 'cantidad'];

  constructor(
    private productoService: ProductoService, 
    private pedidoService: PedidoService,
    private pedidoProductoService: PedidoProductoService
  ) {}

  ngOnInit() {
    this.cargarProductos();
    this.cargarPedidos();
  }

  cargarProductos() {
    this.productoService.getProductos().subscribe({
      next: (res) => {
        this.productos = res;
        if (this.seleccion_tabla === 'productos') {
          this.datosTabla = res;
        }
        console.log("Productos cargados:", this.productos);
      },
      error: (err) => console.error('Error cargando productos:', err)
    });
  }

  cargarPedidos() {
    this.pedidoService.getPedidos().subscribe({
      next: (res) => {
        this.pedidos = res;
        if (this.seleccion_tabla === 'pedidos') {
          this.datosTabla = res;
        }
        console.log("Pedidos cargados:", this.pedidos);
      },
      error: (err) => console.error('Error cargando pedidos:', err)
    });
  }

  cargarPedidoProducto(idPedido: number) {
    this.pedidoProductoService.getPedidoProducto(idPedido).subscribe({
      next: (res) => {
        this.pedidoProducto = res;
        this.datosTabla = res;
        console.log(`Productos del pedido ${idPedido} cargados:`, this.pedidoProducto);
      },
      error: (err) => console.error('Error cargando productos del pedido:', err)
    });
  }

  cambioTabla(tabla: 'productos' | 'pedidos') {
    this.seleccion_tabla = tabla;
    console.log("Tabla seleccionada:", this.seleccion_tabla);

    if (tabla === 'productos') this.datosTabla = this.productos;
    else if (tabla === 'pedidos') this.datosTabla = this.pedidos;
  }

  seleccionarPedido() {
    if (this.inputIdPedido > 0) {
      this.seleccionarPedidoEvent.emit(this.inputIdPedido);
      this.cargarPedidoProducto(this.inputIdPedido);
    }
  }

  buscarProducto(id?: number) {
    if (id) {
      this.productoService.getProductoId(id).subscribe({
        next: (res) => this.datosTabla = [res],
        error: (err) => console.error('Error al buscar producto por id:', err)
      });
    }  else {
      this.cargarProductos();
    }
  }
}
