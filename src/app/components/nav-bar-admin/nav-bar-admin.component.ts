import { Component,EventEmitter,Input,Output } from '@angular/core';
import { CommonModule } from '@angular/common';
import { BotonCerrarSesionComponent } from "../boton-cerrar-sesion/boton-cerrar-sesion.component";
@Component({
  selector: 'app-nav-bar-admin',
  standalone: true,
  imports: [BotonCerrarSesionComponent,BotonCerrarSesionComponent,CommonModule],
  templateUrl: './nav-bar-admin.component.html',
  styleUrl: './nav-bar-admin.component.css'
})
export class NavBarAdminComponent {
  @Input() rol:string  = 'admin';
  @Output() cambioTabla = new EventEmitter<'productos' | 'pedidos'>();

  boton_producto() {
    this.cambioTabla.emit('productos');
  }

  boton_pedido() {
    this.cambioTabla.emit('pedidos');
  }
}
