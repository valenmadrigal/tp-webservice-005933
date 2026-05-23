import { Component, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { DecimalPipe } from '@angular/common';
import { ConversorService } from '../../services/conversor';

@Component({
  selector: 'app-conversor',
  standalone: true,
  imports: [FormsModule, DecimalPipe],
  templateUrl: './conversor.html'
})
export class ConversorComponent implements OnInit {

  monedas: { code: string; name: string }[] = [];
  cantidad: number | null = null;
  monedaOrigen = 'USD';
  monedaDestino = 'ARS';
  resultado: number | null = null;
  tasa: number | null = null;
  cargando = false;
  cargandoMonedas = true;
  error = '';

  constructor(private conversorService: ConversorService) {}

  ngOnInit(): void {
    this.conversorService.getCurrencies().subscribe({
      next: (data) => {
        this.monedas = Object.entries(data.currencies).map(([code, name]) => ({
          code,
          name: `${code} - ${name}`
        }));
        this.cargandoMonedas = false;
      },
      error: () => {
        this.error = 'No se pudo cargar la lista de monedas.';
        this.cargandoMonedas = false;
      }
    });
  }

  convertir(): void {
    if (!this.cantidad || this.cantidad <= 0) {
      this.error = 'Ingresá un monto válido.';
      return;
    }
    this.error = '';
    this.cargando = true;
    this.resultado = null;

    this.conversorService.convert(this.monedaOrigen, this.monedaDestino, this.cantidad).subscribe({
      next: (data) => {
        this.resultado = data.result;
        this.tasa = data.info?.rate ?? null;
        this.cargando = false;
      },
      error: () => {
        this.error = 'Error al convertir. Verificá tu API Key.';
        this.cargando = false;
      }
    });
  }

  intercambiar(): void {
    [this.monedaOrigen, this.monedaDestino] = [this.monedaDestino, this.monedaOrigen];
    this.resultado = null;
  }
}