import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({ providedIn: 'root' })
export class PeliculasService {

  private url = 'https://imdb-top-100-movies.p.rapidapi.com/';

  private headers = new HttpHeaders({
    'X-RapidAPI-Key': '36ca386137msha874343e610d389p145262jsn8813e3881c6e',
    'X-RapidAPI-Host': 'imdb-top-100-movies.p.rapidapi.com'
  });

  constructor(private http: HttpClient) {}

  getTopMovies(): Observable<any[]> {
    return this.http.get<any[]>(this.url, { headers: this.headers });
  }
}
