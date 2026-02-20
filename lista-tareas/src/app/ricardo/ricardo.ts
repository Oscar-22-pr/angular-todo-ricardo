import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import{ FormsModule } from '@angular/forms';

@Component({
  selector: 'app-ricardo',
  imports: [CommonModule, FormsModule], //Importa herramientas: Common (para bucles) y Forms (para inputs)
  templateUrl: './ricardo.html',
  styleUrl: './ricardo.css',
})
export class Ricardo {
  // 'nuevaTarea' almacenará lo que el usuario escribe en el input en tiempo real (gracias a ngModel)
  nuevaTarea: string = '';
  // 'listaTareas' es nuestro "almacén". Reemplaza la manipulación manual del DOM 
  listaTareas: string[] = ['Tarea inicial de ricardo'];
  // Función para agregar tareas al arreglo
  agregarTarea(): void {
    // Validamos que el texto no esté vacío o solo contenga espacios
    if (this.nuevaTarea.trim() !== '') {
      // En Angular, NO buscamos el <ul> para inyectar HTML.
      // Simplemente agregamos el nuevo texto al arreglo y Angular "reacciona" actualizando la vista.
      this.listaTareas.push(this.nuevaTarea);
      // Limpiamos el modelo. Al limpiar la variable, el input en el HTML se vacía automáticamente.
      this.nuevaTarea = '';
    }
  }
// Función para eliminar una tarea específica
  borrarTarea(index: number): void {
    this.listaTareas.splice(index, 1);
  }
  
}
