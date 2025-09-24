import { Routes } from '@angular/router';
import { PaginaLoginComponent } from './pages/pagina-login/pagina-login.component';
import { PaginaPrincipalComponent } from './pages/pagina-principal/pagina-principal.component';
import { PaginaAdminComponent } from './pages/pagina-admin/pagina-admin.component';
import { PaginaSuperAdminComponent } from './pages/pagina-super-admin/pagina-super-admin.component';

export const routes: Routes = [
    { path: '', redirectTo: 'login', pathMatch: 'full' },
    { path: 'login', component: PaginaLoginComponent },       
    { path: 'principal', component: PaginaPrincipalComponent } ,
    { path: 'admin', component: PaginaAdminComponent } ,
    { path: 'superadmin', component: PaginaSuperAdminComponent} 
];
