import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({ providedIn: 'root' })
export class CarsService {

  private baseUrl = 'https://car-specs.p.rapidapi.com/v2';

  private headers = new HttpHeaders({
    'X-RapidAPI-Key': '36ca386137msha874343e610d389p145262jsn8813e3881c6e',
    'X-RapidAPI-Host': 'car-specs.p.rapidapi.com'
  });

  constructor(private http: HttpClient) {}

  getMarcas(): Observable<any[]> {
    return this.http.get<any[]>(`${this.baseUrl}/cars/makes`, { headers: this.headers });
  }
  getModelos(makeId: string): Observable<any[]> {
  return this.http.get<any[]>(`${this.baseUrl}/cars/makes/${makeId}/models`, { headers: this.headers });
}
}
