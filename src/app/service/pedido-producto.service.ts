import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Observable } from 'rxjs';
import { pedidoProducto } from '../interface/pedido-producto';

@Injectable({
  providedIn: 'root'
})
export class PedidoProductoService {

  private apiUrl = 'http://localhost:3000/Pedido_producto';

  constructor(private http: HttpClient) {}

  private getHeaders() {
    const token = localStorage.getItem('token');
    return {
      headers: new HttpHeaders({
        'Authorization': `Bearer ${token}`
      })
    };
  }

  getPedidoProducto(idPedido: number): Observable<pedidoProducto[]> {
    return this.http.get<pedidoProducto[]>(`${this.apiUrl}/${idPedido}`, this.getHeaders());
  }
}
