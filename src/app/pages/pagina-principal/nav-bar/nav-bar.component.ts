import { Component } from '@angular/core';
import { BotonCerrarSesionComponent } from '../../../components/boton-cerrar-sesion/boton-cerrar-sesion.component';

@Component({
  selector: 'app-nav-bar',
  standalone: true,
  imports: [BotonCerrarSesionComponent,],
  templateUrl: './nav-bar.component.html',
  styleUrl: './nav-bar.component.css'
})
export class NavBarComponent {

}
