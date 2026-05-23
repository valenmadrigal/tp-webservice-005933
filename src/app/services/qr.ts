import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({ providedIn: 'root' })
export class QrService {

  private url = 'https://superhero-search.p.rapidapi.com/api/';

  private headers = new HttpHeaders({
    'X-RapidAPI-Key': '36ca386137msha874343e610d389p145262jsn8813e3881c6e',
    'X-RapidAPI-Host': 'superhero-search.p.rapidapi.com'
  });

  constructor(private http: HttpClient) {}

  buscarHeroe(nombre: string): Observable<any> {
    return this.http.get<any>(`${this.url}?hero=${nombre}`, { headers: this.headers });
  }
}