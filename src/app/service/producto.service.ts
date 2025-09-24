import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Observable } from 'rxjs';
import { producto } from '../interface/producto';

@Injectable({
  providedIn: 'root'
})
export class ProductoService {
  private apiUrl = 'http://localhost:3000/productos';

  constructor(private http: HttpClient) {}





  private getHeaders() {
    const token = localStorage.getItem('token') || '';
    return {
      headers: new HttpHeaders({
        'Authorization': `Bearer ${token}`
      })
    };
  }

  getProductos(): Observable<producto[]> {
    return this.http.get<producto[]>(this.apiUrl);
  }

  getProductosLimitado(page: number = 1, limit: number = 6): Observable<producto[]> {
    return this.http.get<producto[]>(`${this.apiUrl}?page=${page}&limit=${limit}`);
  }


  getProductoId(id: number): Observable<producto> {
    return this.http.get<producto>(`${this.apiUrl}/${id}`, this.getHeaders());
  }

  getProductoNombre(nombre: string): Observable<producto[]> {
    return this.http.get<producto[]>(`${this.apiUrl}/nombre/${nombre}`, this.getHeaders());
  }

  crearProducto(prod: Omit<producto, 'id'>): Observable<producto> {
    return this.http.post<producto>(this.apiUrl, prod, this.getHeaders());
  }

  actualizarProducto(id: number, prod: producto): Observable<producto> {
    return this.http.put<producto>(`${this.apiUrl}/${id}`, prod, this.getHeaders());
  }

  borrarProducto(id: number): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/${id}`, this.getHeaders());
  }
    getProductoIdB(id: number) {
  return this.http.get<producto>(`${this.apiUrl}/${id}`, {
    headers: {
      Authorization: `Bearer ${localStorage.getItem('token')}`
    }
  });
}



}
