import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { TtsService } from '../../services/tts';

@Component({
  selector: 'app-tts',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './tts.html'
})
export class TtsComponent {

  texto = '';
  vozSeleccionada = 'alloy';
  audioUrl: string | null = null;
  cargando = false;
  error = '';

  voces = [
    { id: 'alloy',   nombre: 'Alloy (neutro)' },
    { id: 'echo',    nombre: 'Echo (masculino)' },
    { id: 'fable',   nombre: 'Fable (suave)' },
    { id: 'onyx',    nombre: 'Onyx (grave)' },
    { id: 'nova',    nombre: 'Nova (femenino)' },
    { id: 'shimmer', nombre: 'Shimmer (brillante)' }
  ];

  constructor(private ttsService: TtsService) {}

  convertir(): void {
    if (!this.texto.trim()) {
      this.error = 'Ingresá un texto para convertir.';
      return;
    }
    this.error = '';
    this.cargando = true;
    if (this.audioUrl) URL.revokeObjectURL(this.audioUrl);
    this.audioUrl = null;

    this.ttsService.convertToSpeech(this.texto, this.vozSeleccionada).subscribe({
      next: (blob) => {
        this.audioUrl = URL.createObjectURL(blob);
        this.cargando = false;
      },
      error: () => {
        this.error = 'Error al generar el audio. Verificá tu API Key.';
        this.cargando = false;
      }
    });
  }
}