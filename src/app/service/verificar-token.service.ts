import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class VerificarTokenService {
  private _token: string = '';

  constructor(private http: HttpClient) {}

  token(token: string) {
    this._token = token;
    localStorage.setItem('token', token); 
  }

  verificacion(route: string): Observable<{ rol: number }> {
    const token = this._token || localStorage.getItem('token') || '';
    const headers = new HttpHeaders({ Authorization: `Bearer ${token}` });
    return this.http.get<{ rol: number }>(`http://localhost:3000/${route}`, { headers });
  }
}
