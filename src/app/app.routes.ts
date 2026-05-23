import { Routes } from '@angular/router';
import { PeliculasComponent } from './components/peliculas/peliculas';
import { CarsComponent} from './components/cars/cars';
import { ConversorComponent } from './components/conversor/conversor';
import { TtsComponent } from './components/tts/tts';
import { QrComponent } from './components/qr/qr';


export const routes: Routes = [
  { path: '',          redirectTo: 'peliculas', pathMatch: 'full' },
  { path: 'peliculas', component: PeliculasComponent },
  { path: 'cars',      component: CarsComponent },
  { path: 'conversor', component: ConversorComponent },
  { path: 'tts',       component: TtsComponent },
  { path: 'qr',        component: QrComponent },
  { path: '**',        redirectTo: 'peliculas' }
];