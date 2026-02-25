import { Component } from '@angular/core';
import { CursoService } from '../../services/curso.service';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-lista-curso',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './lista-curso.component.html',
  styleUrl: './lista-curso.component.css'
})
export class ListaCursoComponent {
  constructor(public cursoService : CursoService){}

    get cursos(){
      return this.cursoService.getCursos()
    }

    cambiarEstado(index:number){
      this.cursoService.cambiarEstado(index)
    }

    eliminar(index:number){
      this.cursoService.eliminarCurso(index)
    }
  
}
