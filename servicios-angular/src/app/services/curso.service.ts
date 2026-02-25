import { Injectable } from '@angular/core';

export interface Curso{
  nombre : string;
  duracion : number;
  nivel : string;
  estado :boolean ;
}

@Injectable({
  providedIn: 'root'
})
export class CursoService {
   private cursos : Curso [] = [];
  
   getCursos(){
    return this.cursos;
   }
   agregarCursos( curso : Curso){
    this.cursos.push(curso);
   }
   cambiarEstado(index : number){
    this.cursos[index].estado = !this.cursos[index].estado;
   }
   eliminarCurso(index : number){
    this.cursos.splice(index, 1);
   }
}
