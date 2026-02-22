import { Component, signal } from '@angular/core';
import  { DatePipe } from '@angular/common';  
import { FormGroup, FormControl, Validators,ReactiveFormsModule} from '@angular/forms';


//Definir una interfaz para el tipado de las noticias

interface itipadoNoticia {
  titulo: string;
  imagen: { url: string; info: string };
  texto: string;
  fecha: Date;
}

//Decorador y clase de la app principal

@Component({
  selector: 'app-root',
  imports: [DatePipe, ReactiveFormsModule],
  templateUrl: './app.html',
  styleUrl: './app.css'
})

export class App {

//Crear un array de noticias con el tipado definido e inicializar con dos noticias de ejemplo

noticias = signal<itipadoNoticia[]>([
  { titulo: 'Perro muerde a hombre', 
    imagen: { url: 'https://image2url.com/r2/default/images/1771664891771-a0195e32-ad56-43cd-a956-925301761420.png', info: 'Perromalo' }, 
    texto: 'Un hombre resultó herido esta mañana tras ser atacado por un canino en las inmediaciones del parque central. El incidente ocurrió de forma repentina cuando el animal, que se encontraba sin correa, reaccionó de manera agresiva ante la presencia del transeúnte, propinándole una mordedura en la pierna que requirió asistencia médica inmediata. Testigos en el lugar calificaron la escena como impactante', 
    fecha: new Date(2023, 10, 25, 14, 30, 0) },
  { titulo: 'Hombre muerde a perro', 
    imagen: { url: 'https://image2url.com/r2/default/images/1771664377240-5218ccb4-f661-4aa9-a821-220aba7ddf6a.jpg', 
    info: 'Hombremalo'}, 
    texto: 'Rompiendo con milenios de tradición biológica y etiqueta urbana, un hombre decidió hoy que ya estaba bien de ser la víctima y decidió devolverle el favor a la naturaleza: mordió a un perro en pleno centro de la ciudad.Testigos oculares, que aún no han salido de su asombro, afirman que el sujeto, tras una acalorada discusión unilateral con un caniche que le ladraba de más, se lanzó al suelo al grito de "¡a ver si a ti te gusta!', fecha: new Date(2026, 0, 30, 0o4, 30, 0) },
 ]);


reactiveForm: FormGroup;

//Definición de formulario y validacióno


constructor() {
    this.reactiveForm = new FormGroup({
      titulo: new FormControl('', [Validators.required, Validators.minLength(5)]),
      imagenUrl: new FormControl('', [Validators.required]),
      imagenInfo: new FormControl('', [Validators.required]),
      texto: new FormControl('', [Validators.required, Validators.minLength(5)]),
      fecha: new FormControl(new Date(), [Validators.required])
    });
  }


//Volcar los datos del formulario al array de noticias, actualizar para que se pinte en HTML y limpiar formulario

cargarDatos() {
    if (this.reactiveForm.valid) {
      const formValue = this.reactiveForm.value;
      const nuevaNoticia: itipadoNoticia = {
        titulo: formValue.titulo,
        imagen: {
          url: formValue.imagenUrl,
          info: formValue.imagenInfo
        },
        texto: formValue.texto,
        fecha: new Date(formValue.fecha)
      };

      this.noticias.update(prev => [...prev, nuevaNoticia]);
      this.reactiveForm.reset({ fecha: new Date() }); // Limpiar formulario
    }
  }
}
