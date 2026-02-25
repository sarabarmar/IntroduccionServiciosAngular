import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { RegistroCursoComponent } from './components/registro-curso/registro-curso.component';
import { ListaCursoComponent } from './components/lista-curso/lista-curso.component';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, RegistroCursoComponent, ListaCursoComponent],
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css']
})
export class AppComponent {
  title = 'servicios-angular';
}
