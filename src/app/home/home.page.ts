import { Component } from '@angular/core';
import { IonHeader, IonToolbar, IonTitle, IonContent } from '@ionic/angular/standalone';
import { Task } from '../models/task.model'; 
@Component({
  selector: 'app-home',
  templateUrl: 'home.page.html',
  styleUrls: ['home.page.scss'],
  imports: [IonHeader, IonToolbar, IonTitle, IonContent],
})
export class HomePage {

  //Arreglo de tareas
  tasks: Task[] = [
    { id:1,
      titulo:'Configuracion de ionik',
      descripcion:'Instalar Node.js, Angular', 
      finalizado:true, 
      prioridad:'Alta'},

      {
        id: 2,
        titulo: 'Crear tasklist',
        descripcion: 'Crear el proyecto inicial de tasklist',
        finalizado: false,
        prioridad: 'Alta'
      }
    ];

  constructor() {
    console.log(this.tasks);
  }

}
