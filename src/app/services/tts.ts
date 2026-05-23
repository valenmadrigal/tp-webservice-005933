import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({ providedIn: 'root' })
export class TtsService {

  private url = 'https://open-ai-text-to-speech1.p.rapidapi.com/';

  private headers = new HttpHeaders({
    'X-RapidAPI-Key': '36ca386137msha874343e610d389p145262jsn8813e3881c6e',
    'X-RapidAPI-Host': 'open-ai-text-to-speech1.p.rapidapi.com',
    'Content-Type': 'application/json'
  });

  constructor(private http: HttpClient) {}

  convertToSpeech(text: string, voice: string = 'alloy'): Observable<Blob> {
    const body = { model: 'tts-1', input: text, voice };
    return this.http.post(this.url, body, {
      headers: this.headers,
      responseType: 'blob'
    });
  }
}