import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs/internal/Observable';

interface Usuario {
  id: string;
  name?: string;
  email: string;
  password: string;
}

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  private apiUrl = 'http://localhost:8080/api/usuario';
  constructor(private http: HttpClient) { }

  cadastrar(usuario: Usuario): Observable<string> {
    return this.http.post(`${this.apiUrl}/cadastrar`, usuario, {
      responseType: 'text'
    });
  }

  login(usuario: Usuario): Observable<Usuario | null> {
    return this.http.post<Usuario | null>(`${this.apiUrl}/login`, usuario);
  }
}
