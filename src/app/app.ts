import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { AlimentacaoSaudavel } from './alimentacao-saudavel/alimentacao-saudavel';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, AlimentacaoSaudavel],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('AlimentacaoSaudavel');
}
