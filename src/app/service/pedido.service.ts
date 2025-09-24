import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Observable } from 'rxjs';
import { pedidos } from '../interface/pedidos';

@Injectable({
  providedIn: 'root'
})
export class PedidoService {
  private apiUrl = 'http://localhost:3000/pedidos';

  constructor(private http: HttpClient) {}
  private getHeaders() {
    const token = localStorage.getItem('token'); 
    return {
      headers: new HttpHeaders({
        'Authorization': `Bearer ${token}`
      })
    };
  }
  

  getPedidos(): Observable<pedidos[]> {
    console.log('PedidoService: se llamó getPedidos()');
    return this.http.get<pedidos[]>(this.apiUrl, this.getHeaders());
  }
}