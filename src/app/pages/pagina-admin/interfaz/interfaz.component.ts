import { Component, Input, Output, EventEmitter } from '@angular/core';
import { NgIf } from "@angular/common";
import { FormsModule } from '@angular/forms';
import { producto } from '../../../interface/producto';
import { ProductoService } from '../../../service/producto.service';

@Component({
  selector: 'app-interfaz',
  standalone: true,
  imports: [NgIf, FormsModule],
  templateUrl: './interfaz.component.html',
  styleUrl: './interfaz.component.css'
})
export class InterfazComponent  {
  @Input() tipo_entrada: string = 'productos';
  inputBuscar = { id: 0 };
  productos: producto[] = [];
  inputProducto: producto = { id:0,nombre: '',img:"", precio_unitario: 0, stock: 0 };

  @Output() seleccionarPedidoEvent = new EventEmitter<number>();
  inputIdPedido: number = 0;

  constructor(private productoService: ProductoService) {}

  ngOnInit(): void {
    this.cargarProductos();
  }

  cargarProductos() {
    this.productoService.getProductos().subscribe(res => {
      this.productos = res;
    });
  }

  crearProducto() {
    if (!this.inputProducto.nombre) return alert('Ingrese un nombre de producto');

    this.productoService.crearProducto(this.inputProducto).subscribe({
      next: () => {
        alert('Producto creado con éxito');
        this.inputProducto = { id:0,nombre: '',img:"", precio_unitario: 0, stock: 0 };
        this.cargarProductos();
      },
      error: err => console.error('Error al crear producto', err)
    });
  }

  actualizarProducto(id: number) {
    const producto = this.productos.find(p => p.id === id);
    if (!producto) return;

    this.productoService.actualizarProducto(id, producto).subscribe({
      next: () => this.cargarProductos(),
      error: err => console.error('Error al actualizar producto', err)
    });
  }

  borrarProducto(id: number) {
    this.productoService.borrarProducto(id).subscribe({
      next: () => this.cargarProductos(),
      error: err => console.error('Error al eliminar producto', err)
    });
  }

  seleccionarPedido() {
    if (this.inputIdPedido > 0) {
      this.seleccionarPedidoEvent.emit(this.inputIdPedido);
    }
  
  }
  buscarProducto(id?: number) {
  if (id) {
    this.productoService.getProductoIdB(id).subscribe({
      next: (res) => this.productos = [res],
      error: (err) => console.error('Error al buscar por id', err)
    });
  } else {
    this.cargarProductos(); 
  }
}

}
