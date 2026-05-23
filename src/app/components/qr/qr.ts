import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { QrService } from '../../services/qr';

@Component({
  selector: 'app-qr',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './qr.html'
})
export class QrComponent {

  nombre = '';
  heroe: any = null;
  cargando = false;
  error = '';

  constructor(private qrService: QrService) {}

  buscar(): void {
    if (!this.nombre.trim()) {
      this.error = 'Ingresá el nombre de un superhéroe.';
      return;
    }
    this.error = '';
    this.cargando = true;
    this.heroe = null;

    this.qrService.buscarHeroe(this.nombre).subscribe({
      next: (data) => {
        console.log('Héroe:', data);
        this.heroe = data;
        this.cargando = false;
      },
      error: () => {
        this.error = 'No se encontró el héroe. Probá con otro nombre.';
        this.cargando = false;
      }
    });
  }
}