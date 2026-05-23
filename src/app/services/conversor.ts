import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({ providedIn: 'root' })
export class ConversorService {

  private baseUrl = 'https://api.apilayer.com/currency_data';

  private headers = new HttpHeaders({
    'apikey': 'ThaCYFNP9iba4xr3ekl6FbQvwaaUrEIz'
  });

  constructor(private http: HttpClient) {}

  getCurrencies(): Observable<any> {
    return this.http.get<any>(`${this.baseUrl}/list`, { headers: this.headers });
  }

  convert(from: string, to: string, amount: number): Observable<any> {
    return this.http.get<any>(
      `${this.baseUrl}/convert?from=${from}&to=${to}&amount=${amount}`,
      { headers: this.headers }
    );
  }
}