import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { CarsService } from '../../services/cars';

declare var bootstrap: any;

@Component({
  selector: 'app-cars',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './cars.html'
})
export class CarsComponent implements OnInit {

  marcas: any[] = [];
  modelos: any[] = [];
  marcaSeleccionada: any = null;
  cargando = true;
  cargandoModelos = false;
  error = '';

  constructor(private carsService: CarsService) {}

  ngOnInit(): void {
    this.carsService.getMarcas().subscribe({
      next: (data) => {
        console.log('Marcas:', data);
        this.marcas = data;
        this.cargando = false;
      },
      error: () => {
        this.error = 'No se pudieron cargar las marcas.';
        this.cargando = false;
      }
    });
  }

  verModelos(marca: any): void {
    this.marcaSeleccionada = marca;
    this.modelos = [];
    this.cargandoModelos = true;

    this.carsService.getModelos(marca.id).subscribe({
      next: (data) => {
        this.modelos = data;
        this.cargandoModelos = false;
        const modal = new bootstrap.Modal(document.getElementById('modalModelos')!);
        modal.show();
      },
      error: () => {
        this.cargandoModelos = false;
        const modal = new bootstrap.Modal(document.getElementById('modalModelos')!);
        modal.show();
      }
    });
  }
}