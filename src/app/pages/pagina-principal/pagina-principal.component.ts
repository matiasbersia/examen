import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ProductosComponent } from './productos/productos.component';
import { ProductoService } from '../../service/producto.service';
import { producto } from '../../interface/producto';
import { NavBarComponent } from './nav-bar/nav-bar.component';

@Component({
  selector: 'app-pagina-principal',
  standalone: true,
  imports: [CommonModule, ProductosComponent,NavBarComponent],
  templateUrl: './pagina-principal.component.html',
  styleUrls: ['./pagina-principal.component.css']
})
export class PaginaPrincipalComponent {
  productos: producto[] = [];
  totalProductos = 0;
  paginaActual = 1;
  limite = 6;

  constructor(private productoService: ProductoService) {}

  ngOnInit() {
    this.cargarProductos();
    
  }

 cargarProductos() {
  this.productoService.getProductos().subscribe((res: producto[]) => {
    this.totalProductos = res.length;
    const start = (this.paginaActual - 1) * this.limite;
    const end = start + this.limite;
    this.productos = res.slice(start, end);
    console.log("Página:", this.paginaActual, "Productos:", this.productos);
  });
}

siguientePagina() {
  if (this.paginaActual < Math.ceil(this.totalProductos / this.limite)) {
    this.paginaActual++;
    this.cargarProductos();
  }
}

paginaAnterior() {
  if (this.paginaActual > 1) {
    this.paginaActual--;
    this.cargarProductos();
  }
}
}