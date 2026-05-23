import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { PeliculasService } from '../../services/peliculas.service';

@Component({
  selector: 'app-peliculas',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './peliculas.component.html'
})
export class PeliculasComponent implements OnInit {

  peliculas: any[] = [];
  cargando = true;
  error = '';
  generoSeleccionado = 'Todos';
  generos: string[] = ['Todos'];

  constructor(private peliculasService: PeliculasService) {}

  ngOnInit(): void {
    this.peliculasService.getTopMovies().subscribe({
      next: (data) => {
        console.log('Datos recibidos:', data);
        this.peliculas = data;
        const todosGeneros = data.flatMap((p: any) => p.genre || []);
        this.generos = ['Todos', ...Array.from(new Set<string>(todosGeneros))];
        this.cargando = false;
      },
      error: () => {
        this.error = 'No se pudieron cargar las películas. Verificá tu API Key.';
        this.cargando = false;
      }
    });
  }

  get peliculasFiltradas(): any[] {
    if (this.generoSeleccionado === 'Todos') return this.peliculas;
    return this.peliculas.filter(p => p.genre?.includes(this.generoSeleccionado));
  }

  filtrarPor(genero: string): void {
    this.generoSeleccionado = genero;
  }
}
