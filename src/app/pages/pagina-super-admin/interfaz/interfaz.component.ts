import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { UsuarioService } from '../../../service/usuario.service';
import { Usuario } from '../../../interface/usuarios';

@Component({
  selector: 'app-interfaz',
  standalone: true,
  templateUrl: './interfaz.component.html',
  styleUrls: ['./interfaz.component.css'],
  imports: [CommonModule, FormsModule] 
})
export class InterfazComponent implements OnInit {
  usuarios: Usuario[] = [];
  buscarUsuario: string = '';
  inputUsuario: Usuario = { id: undefined, nombre: '', email: '', contra: '', id_rol: 1 };

  constructor(private usuarioService: UsuarioService) {}

  ngOnInit(): void {
    this.cargarUsuarios();
  }

  cargarUsuarios() {
    this.usuarioService.getUsuarios().subscribe(res => this.usuarios = res);
  }

crearUsuario() {
  alert('Enviando usuario al backend...');

  const { id, ...usuarioSinId } = this.inputUsuario;
  usuarioSinId.id_rol = this.inputUsuario.id_rol;

  console.log('Objeto enviado:', usuarioSinId); // <--- chequeá aquí

  this.usuarioService.crearUsuario(usuarioSinId).subscribe({
    next: res => {
      alert('Usuario creado con éxito');
      console.log('Usuario creado', res);
      this.cargarUsuarios();
    },
    error: err => {
      alert('Error al crear el usuario');
      console.error(err);
    }
  });
}


  actualizarUsuario() {
  this.usuarioService.actualizarUsuario(this.inputUsuario.id!, this.inputUsuario)
    .subscribe({
      next: res => {
        alert('Usuario actualizado con éxito');
        console.log('Usuario actualizado', res);
        this.inputUsuario = { id: 0, nombre: '', email: '', contra: '', id_rol: 1 }; 
        this.cargarUsuarios();
      },
      error: err => {
        alert('Error al actualizar el usuario');
        console.error(err);
      }
    });
}


 borrarUsuario(id?: number) {
  if (id === undefined) {
    alert('ID inválido');
    return;
  }
  this.usuarioService.borrarUsuario(id).subscribe({
    next: () => {
      alert('Usuario borrado con éxito');
      this.cargarUsuarios();
    },
    error: err => {
      alert('Error al borrar el usuario');
      console.error(err);
    }
  });
}




}