import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Ricardo } from './ricardo/ricardo';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, Ricardo],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('lista-tareas');
}
