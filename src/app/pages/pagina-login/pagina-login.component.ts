
import { Component } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { VerificarTokenService } from '../../service/verificar-token.service';

@Component({
  selector: 'app-pagina-login',
  standalone: true,
  imports: [FormsModule,CommonModule],
  templateUrl: './pagina-login.component.html',
  styleUrl: './pagina-login.component.css'
})
export class PaginaLoginComponent {
  usuario:string="";
  password:string="";
  texto:string="";
  usuarioIncorrecto:boolean = false;
  passwordIncorrecta:boolean = false;
constructor(private http: HttpClient, private router: Router, 
  private authService: VerificarTokenService) {}

verificacion(){
//console.log('Usuario:', this.usuario);
  //console.log('Contraseña:', this.password);

  this.usuarioIncorrecto = !this.usuario;
  this.passwordIncorrecta = !this.password || this.password.length < 8;

  if (this.usuarioIncorrecto) {
    this.texto = 'Completá todos los campos de Gmail';
    return;
  }

  if (this.passwordIncorrecta) {
    this.texto = 'La contraseña debe tener al menos 8 caracteres';
    return;
  }

  this.texto = '';   
}



verificarRol() {
  this.authService.verificacion('verificar').subscribe({
    next: res => {
      if (res.rol === 1) this.router.navigate(['/principal']);
      else if (res.rol === 2) this.router.navigate(['/admin']);
      else if (res.rol === 3) this.router.navigate(['/superadmin']);
    },
    error: err => {
      console.error(err);
      this.texto = 'No autorizado';
    }
  });
}



registro() {
  this.verificacion()

  this.http.post('http://localhost:3000/registro', {
    email: this.usuario,
    password: this.password
  }).subscribe({
    next: (res) => {
      this.login()
    },
    error: (err) => {
      console.error('Error del servidor:', err);
      this.texto = 'Ocurrio un error al registrarse';
    }
  });
}


login() {
  this.verificacion()

  this.http.post<{ token: string }>('http://localhost:3000/login', {
    email: this.usuario,
    password: this.password
  }).subscribe({
    next: (res) => {
      //console.log(" andaaaaaaaaa ")
      
      this.authService.token(res.token); 
      this.verificarRol();
    },
    error: (err) => {
      console.error('error del servdor:', err);
      this.texto = 'Ocurrio un error al registrarse';
    }
  });
}
}
