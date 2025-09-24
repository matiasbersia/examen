import { Component } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-boton-cerrar-sesion',
  standalone: true,
  imports: [],
  templateUrl: './boton-cerrar-sesion.component.html',
  styleUrls: ['./boton-cerrar-sesion.component.css',]
})
export class BotonCerrarSesionComponent {
  constructor( private router: Router) {}
 salir(){
  this.router.navigate(['/login']);
 }
}
