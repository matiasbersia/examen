import { Component, OnInit } from '@angular/core';
import { BotonCerrarSesionComponent } from "../../components/boton-cerrar-sesion/boton-cerrar-sesion.component";
import { InterfazComponent } from "./interfaz/interfaz.component";
import { TableComponent } from "../../components/table/table.component";
import { Usuario } from '../../interface/usuarios';
import { UsuarioService } from '../../service/usuario.service';

@Component({
  selector: 'app-pagina-super-admin',
  standalone: true,
  imports: [BotonCerrarSesionComponent, InterfazComponent, TableComponent],
  templateUrl: './pagina-super-admin.component.html',
  styleUrl: './pagina-super-admin.component.css'
})


export class PaginaSuperAdminComponent implements OnInit {
  columnas: string[] = ["id", "email", "contraseña", "id_rol"];
  usuarios: Usuario[] = [];

  constructor(private usuarioService: UsuarioService) {}

  ngOnInit(): void {
    this.usuarioService.getUsuarios().subscribe({
      next: (res: Usuario[]) => {
        this.usuarios = res;
        console.log("Usuarios cargados:", this.usuarios);
      },
      error: (err) => {
        console.error("Error al traer usuarios", err);
      }
    });
  }

}
