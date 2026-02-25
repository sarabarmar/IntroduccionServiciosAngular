import { Component } from '@angular/core';
import { CursoService } from '../../services/curso.service';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-registro-curso',
  standalone: true,
  imports: [FormsModule, CommonModule],
  templateUrl: './registro-curso.component.html',
  styleUrl: './registro-curso.component.css'
})
export class RegistroCursoComponent {
  nombre = '';
  duracion = 0;
  nivel = 'Basico';

  constructor(private CursoService: CursoService) {}
  registrarCurso() {
    if (this.nombre && this.duracion > 0) {
      this.CursoService.agregarCursos({
        nombre: this.nombre,
        duracion: this.duracion,
        nivel : this.nivel,
        estado : true
      })

      this.nombre = ''
      this.duracion= 0
      this.nivel = 'Basico'
    }
  }
}